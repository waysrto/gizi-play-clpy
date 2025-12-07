//waysrto
let draggedFood = null;
let notif = document.getElementById("notif");



// SOUND

let bgm = document.getElementById("bgm");
let sSuccess = document.getElementById("sfx-success");
let sFailed = document.getElementById("sfx-failed");
let sBenar = document.getElementById("sfx-berhasil");

bgm.volume      = 0.40;   // backsound
sBenar.volume   = 0.15;   // benar
sFailed.volume  = 0.5;    // salah
sSuccess.volume = 0.6;   // menang

document.addEventListener("click", () => {

    bgm.play();

    [sSuccess, sFailed, sBenar].forEach(sound => {
        sound.play()
            .then(() => {
                sound.pause();
                sound.currentTime = 0;
            })
            .catch(() => {});
    });

}, { once: true });



// POPUP

let winPopup = document.getElementById("winPopup");



// COUNTER

let cKarbo = 0;
let cProtein = 0;
let cBuah = 0;
let cSayur = 0;



// STAR SYSTEM

let mistakes = 0;
const MAX_STAR = 5;

function updateStars(){

    let progress = cKarbo + cProtein + cBuah + cSayur;

    let starsLeft = MAX_STAR - mistakes;
    if(starsLeft < 0) starsLeft = 0;

    starsLeft = Math.min(starsLeft, progress + 1);

    let starText =
        "⭐".repeat(starsLeft) +
        "☆".repeat(MAX_STAR - starsLeft);

    document.getElementById("finalStars").innerHTML = starText;
}



// DRAG FOOD

document.querySelectorAll(".food").forEach(food => {

    food.addEventListener("dragstart", () => {
        draggedFood = food;
    });

});



// DROP ZONE

document.querySelectorAll(".zone").forEach(zone => {

    zone.addEventListener("dragover", e => {
        e.preventDefault();
        zone.classList.add("dragover");
    });

    zone.addEventListener("dragleave", () => {
        zone.classList.remove("dragover");
    });

    zone.addEventListener("drop", e => {

        e.preventDefault();
        zone.classList.remove("dragover");

        if(!draggedFood) return;

        let zoneType = zone.dataset.zone;
        let foodType = draggedFood.dataset.type;

        
        //  SALAH
        
        if(zoneType !== foodType){

            showNotifImage("assets/salah.png");

            mistakes++;
            updateStars();

            sFailed.currentTime = 0;
            sFailed.play();

            let plateArea = document.querySelector(".plate-container");
            plateArea.classList.add("shake");

            setTimeout(()=>{
                plateArea.classList.remove("shake");
            },350);

            let plate = document.getElementById("plate");

            plate.classList.add("error-flash");
            setTimeout(()=>{
                plate.classList.remove("error-flash");
            },400);

            return;
        }


        
        //  BENAR
        
        zone.innerHTML = "";

        let clone = draggedFood.cloneNode(true);

        clone.style.position = "absolute";
        clone.style.width = draggedFood.dataset.size || "165px";
        clone.style.left = "50%";
        clone.style.top = "50%";
        clone.style.transform = "translate(-50%, -50%)";
        clone.draggable = false;

        zone.appendChild(clone);

        if(zoneType === "karbo")    cKarbo = 1;
        if(zoneType === "protein") cProtein = 1;
        if(zoneType === "buah")    cBuah = 1;
        if(zoneType === "sayur")   cSayur = 1;

        showNotifImage("assets/benar.png");

        sBenar.currentTime = 0;
        sBenar.play();

        updateStars();
        checkWin();

    });

});



// NOTIF GAMBAR

function showNotifImage(imgPath){

    notif.innerHTML = `<img src="${imgPath}">`;
    notif.classList.remove("hidden");

    setTimeout(()=>{
        notif.classList.add("hidden");
        notif.innerHTML = "";
    },1400);

}



// CEK MENANG

function checkWin(){

    if(
        cKarbo === 1 &&
        cProtein === 1 &&
        cBuah === 1 &&
        cSayur === 1
    ){

        setTimeout(() => {
            sSuccess.currentTime = 0;
            sSuccess.play();
        }, 100);

        winPopup.classList.remove("hidden");
    }

}



// POPUP TAP = RESET

winPopup.addEventListener("click", () => {
    winPopup.classList.add("hidden");
    resetPlate();
});



// RESET GAME

function resetPlate(){

    document.querySelectorAll(".zone").forEach(z => {
        z.innerHTML = "";
    });

    cKarbo = 0;
    cProtein = 0;
    cBuah = 0;
    cSayur = 0;

    mistakes = 0;

    updateStars();
}



// RESET BUTTON

document.getElementById("resetBtn")
.addEventListener("click", resetPlate);



// RANDOMIZE FOOD

const foodContainer = document.querySelector(".food-container");
const foods = Array.from(foodContainer.children);

foods.sort(() => Math.random() - 0.5);
foods.forEach(f => foodContainer.appendChild(f));


// INIT STAR
updateStars();
