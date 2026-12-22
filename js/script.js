/* =============================================================
   JAVASCRIPT TRANG CHỦ - Chú thích dành cho người mới học.
   Tệp này xử lý menu, tìm kiếm và lọc danh sách bài học.
   ============================================================= */

// 1. LẤY CÁC PHẦN TỬ HTML THEO ID
const sidebar = document.getElementById('sidebar');
const overlay = document.getElementById('sidebar-overlay');
const menuButton = document.getElementById('sidebar-toggle-btn');
const submenuButton = document.getElementById('submenu-toggle');
const submenu = document.getElementById('submenu-giangday');

// 2. ĐÓNG MENU TRÊN ĐIỆN THOẠI
function closeSidebarOnMobile() {
  sidebar.classList.remove('open');
  overlay.hidden = true;
  menuButton.setAttribute('aria-expanded', 'false');
}

// 3. NHẤN NÚT BA GẠCH ĐỂ ẨN / HIỆN MENU
menuButton.addEventListener('click', () => {
  if (window.innerWidth < 768) {
    const opening = !sidebar.classList.contains('open');
    sidebar.classList.toggle('open', opening);
    overlay.hidden = !opening;
    menuButton.setAttribute('aria-expanded', String(opening));
  } else {
    const collapsed = sidebar.classList.toggle('collapsed');
    menuButton.setAttribute('aria-expanded', String(!collapsed));
  }
});
overlay.addEventListener('click', closeSidebarOnMobile);
sidebar.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', closeSidebarOnMobile);
});

// 4. NHẤN MŨI TÊN ĐỂ ĐÓNG / MỞ MENU CON GIẢNG DẠY
submenuButton.addEventListener('click', () => {
  submenu.hidden = !submenu.hidden;
  submenuButton.setAttribute('aria-expanded', String(!submenu.hidden));
});

// 5. DỮ LIỆU BÀI HỌC MẪU: có thể thêm / sửa từng đối tượng.
const lessonsData = [
  {grade:'10', title:'Chủ đề 1: Máy tính và xã hội tri thức', desc:'Thông tin và xử lý thông tin, thiết bị số và dữ liệu.', type:'Slide PDF'},
  {grade:'10', title:'Lập trình Python cơ bản', desc:'Biến, kiểu dữ liệu, cấu trúc rẽ nhánh và vòng lặp.', type:'Code & Bài tập'},
  {grade:'11', title:'Giới thiệu về Cơ sở dữ liệu', desc:'Khái niệm CSDL, Hệ QTCSDL và mô hình dữ liệu quan hệ.', type:'Slide PDF'},
  {grade:'11', title:'Thực hành SQL cơ bản', desc:'Các câu lệnh CREATE, INSERT, SELECT, UPDATE, DELETE.', type:'Bài tập SQL'},
  {grade:'12', title:'Tạo trang Web với HTML & CSS', desc:'Các thẻ HTML thông dụng và định dạng giao diện cơ bản.', type:'Code mẫu'},
  {grade:'tccd', title:'Tin học cơ bản & Chuyên ngành (TC - CĐ)', desc:'Giáo trình, bài tập thực hành và đề cương ôn tập hệ Trung cấp - Cao đẳng.', type:'PDF & Bài tập'}
];
const gradeNames = {'10':'Tin học 10','11':'Tin học 11','12':'Tin học 12','tccd':'Trung cấp - Cao đẳng'};
let currentGrade = 'all'; // Mặc định hiển thị tất cả.
const searchInput = document.getElementById('search-input');
const lessonList = document.getElementById('lesson-list');

// 6. HÀM TẠO MỘT THẺ BÀI HỌC BẰNG DOM, tránh chèn HTML không an toàn.
function createLessonCard(item) {
  const card = document.createElement('article'); card.className = 'lesson';
  const badge = document.createElement('span'); badge.className = 'badge'; badge.textContent = gradeNames[item.grade];
  const heading = document.createElement('h3'); heading.textContent = item.title;
  const desc = document.createElement('p'); desc.textContent = item.desc;
  const type = document.createElement('small'); type.textContent = 'Loại tài liệu: ' + item.type;
  card.append(badge, heading, desc, type);
  return card;
}

// 7. LỌC BÀI HỌC THEO KHỐI LỚP VÀ TỪ KHÓA TÌM KIẾM
function renderLessons() {
  const keyword = searchInput.value.trim().toLocaleLowerCase('vi');
  const filtered = lessonsData.filter(item => {
    const gradeMatches = currentGrade === 'all' || item.grade === currentGrade;
    const textMatches = (item.title + ' ' + item.desc).toLocaleLowerCase('vi').includes(keyword);
    return gradeMatches && textMatches;
  });
  lessonList.replaceChildren(); // Xóa kết quả cũ trước khi hiển thị kết quả mới.
  if (filtered.length === 0) {
    const message = document.createElement('p'); message.textContent = 'Không tìm thấy tài liệu phù hợp.';
    lessonList.append(message); return;
  }
  filtered.forEach(item => lessonList.append(createLessonCard(item)));
}

// 8. GẮN SỰ KIỆN CHO CÁC NÚT LỌC VÀ Ô TÌM KIẾM
const gradeButtons = document.querySelectorAll('.grade-btn');
gradeButtons.forEach(button => button.addEventListener('click', () => {
  currentGrade = button.dataset.grade;
  gradeButtons.forEach(btn => btn.classList.toggle('selected', btn === button));
  renderLessons();
}));
searchInput.addEventListener('input', renderLessons);
renderLessons(); // Hiển thị danh sách ngay khi trang vừa mở.

// 9. DONG BO TRANG THAI NUT MENU KHI THAY DOI KICH THUOC CUA SO
function syncMenuState() {
  if (window.innerWidth >= 768) {
    sidebar.classList.remove('open');
    overlay.hidden = true;
    menuButton.setAttribute('aria-expanded', String(!sidebar.classList.contains('collapsed')));
  } else {
    sidebar.classList.remove('collapsed');
    menuButton.setAttribute('aria-expanded', String(sidebar.classList.contains('open')));
  }
}
window.addEventListener('resize', syncMenuState);
syncMenuState();
