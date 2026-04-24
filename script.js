// 平滑滚动
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// 导航栏高亮
window.addEventListener('scroll', function() {
    const sections = document.querySelectorAll('section, header');
    const navLinks = document.querySelectorAll('.navigation a');
    
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').substring(1) === current) {
            link.classList.add('active');
        }
    });
});

// 为导航栏添加active样式
const style = document.createElement('style');
style.textContent = `
    .navigation a.active {
        background-color: #e2e8f0;
        color: #1a365d;
    }
`;
document.head.appendChild(style);

// 编辑功能
const editBtn = document.getElementById('edit-btn');
const saveBtn = document.getElementById('save-btn');

// 可编辑元素选择器
const editableElements = [
    '.profile-info h1',
    '.job-title',
    '.contact-info p',
    'section h2',
    '.skill-card h3',
    '.skill-card li',
    '.experience-item h3',
    '.experience-item .date',
    '.experience-item .company',
    '.experience-details li',
    '.project-item h3',
    '.project-item .tech-stack',
    '.project-item .date',
    '.project-background p',
    '.project-responsibility li',
    '.project-achievements li',
    '.evaluation-content p',
    'footer p'
];

// 编辑模式
editBtn.addEventListener('click', function() {
    // 显示保存按钮，隐藏编辑按钮
    saveBtn.style.display = 'inline-block';
    editBtn.style.display = 'none';
    
    // 为所有可编辑元素添加contenteditable属性和editable类
    editableElements.forEach(selector => {
        document.querySelectorAll(selector).forEach(element => {
            element.contentEditable = true;
            element.classList.add('editable');
        });
    });
});

// 保存模式
saveBtn.addEventListener('click', function() {
    // 隐藏保存按钮，显示编辑按钮
    saveBtn.style.display = 'none';
    editBtn.style.display = 'inline-block';
    
    // 移除所有可编辑元素的contenteditable属性和editable类
    editableElements.forEach(selector => {
        document.querySelectorAll(selector).forEach(element => {
            element.contentEditable = false;
            element.classList.remove('editable');
        });
    });
    
    // 提示保存成功
    alert('保存成功！');
});