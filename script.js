const buttons = document.querySelectorAll("#image-picker li");
const image = document.querySelector("#product-image");

buttons.forEach((btn) => {
    btn.addEventListener("click", (e) => {
        //remover a classe "selected" de todos os botoes
        buttons.forEach((b) => {
            b.querySelector(".color").classList.remove("selected");
        });
        const clickedBtn = e.target
        const id = clickedBtn.getAttribute("id");

        clickedBtn.querySelector(".color").classList.add("selected");
        image.classList.add("changing"); //troca de imagem
        image.setAttribute("src", `img/iphone_${id}.jpg`);

        setTimeout(() => {
            image.classList.remove("changing");
        }, 200)

    });
})