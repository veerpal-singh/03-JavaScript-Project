const slids = document.querySelectorAll(".slide");

let counter = 0;

slids.forEach(function(slide,index){

    slide.style.left = `${index * 100}%`   
    
})

function slidImage(){
    
    slids.forEach(function(slide){
        slide.style.transform = `translateX(-${counter * 100}%)`
    })
}

function goNext(){
    counter++
    slidImage()
}

function goPrev(){
    counter--
    slidImage()
}

