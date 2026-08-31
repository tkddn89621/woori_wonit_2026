document.querySelectorAll("[data-current-year]").forEach((element) => {
	element.textContent = new Date().getFullYear();
});

// 추가: 모바일 햄버거 버튼 클릭 시 nav를 열고 닫음
const navToggle = document.querySelector(".nav-toggle");
const primaryNav = document.querySelector("#primary-nav");

if (navToggle && primaryNav) {
	navToggle.addEventListener("click", () => {
		const isOpen = primaryNav.classList.toggle("is-open");
		navToggle.setAttribute("aria-expanded", String(isOpen)); // 추가: 스크린리더에 열림/닫힘 상태 전달
	});
}

const keywordSlides = document.querySelectorAll(".keyword-slide");
const nextKeywordButton = document.querySelector("#next-keyword");

if (keywordSlides.length > 0 && nextKeywordButton) {
	let currentKeyword = 0;

	nextKeywordButton.addEventListener("click", () => {
		// 수정: display 토글 대신, 카드가 가운데로 스크롤되도록 변경 (좌우 카드가 옆에 살짝 보이는 트랙 구조에 맞춤)
		currentKeyword = (currentKeyword + 1) % keywordSlides.length;
		keywordSlides[currentKeyword].scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
		nextKeywordButton.textContent = currentKeyword === keywordSlides.length - 1 ? "처음으로 ↻" : "다음 →";
	});
}
