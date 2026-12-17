// Кнопка «Наверх»
const toTop = document.getElementById("toTop");

window.addEventListener("scroll", function() {
    toTop.classList.toggle("show", window.scrollY > 400);
});

toTop.addEventListener("click", function() {
    window.scrollTo({ top: 0, behavior: "smooth" });
});

// Подсветка текущего раздела в меню
const links = document.querySelectorAll("nav a");
const sections = document.querySelectorAll("section[id]");

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
        if (entry.isIntersecting) {
            links.forEach(function(link) {
                link.classList.toggle(
                    "active",
                    link.getAttribute("href") === "#" + entry.target.id
                );
            });
        }
    });
}, { rootMargin: "-30% 0px -60% 0px" });

sections.forEach(function(section) {
    observer.observe(section);
});

// Переключение вкладок в портфолио (Сайты / Figma / Blender)
const tabButtons = document.querySelectorAll(".tab-btn");
const tabPanels = document.querySelectorAll(".tab-panel");

tabButtons.forEach(function(button) {
    button.addEventListener("click", function() {
        tabButtons.forEach(function(b) { b.classList.remove("active"); });
        tabPanels.forEach(function(p) { p.classList.remove("active"); });

        button.classList.add("active");
        document.getElementById("tab-" + button.dataset.tab).classList.add("active");
    });
});

// Предпросмотр Figma загружается только по кнопке
document.querySelectorAll(".preview-btn").forEach(function(button) {
    button.addEventListener("click", function() {
        const box = button.closest(".card").querySelector(".preview-box");

        if (box.firstChild) {
            box.replaceChildren();
            button.textContent = "Показать превью здесь";
            return;
        }

        const frame = document.createElement("iframe");
        frame.className = "embed";
        frame.src = button.dataset.src;
        frame.title = button.dataset.title;
        frame.allowFullscreen = true;

        const note = document.createElement("p");
        note.className = "preview-note";
        note.textContent = "Если здесь пусто или просит войти — файл закрыт. Нажми «Открыть в Figma» или включи доступ по ссылке (Share → Anyone with the link).";

        box.append(frame, note);
        button.textContent = "Скрыть превью";
    });
});
