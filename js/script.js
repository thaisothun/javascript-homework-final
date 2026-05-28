function viewPhoto(element){
    const display = document.getElementById('display')
    display.children[0].innerHTML = element.alt
    display.children[1].src = element.src
    console.log('event triggers')
}

function returnNoPreview(element){
    const display = document.getElementById('display')
    display.children[0].innerHTML = 'Hover over an image below to display here'
    display.children[1].src = 'img/noPreview.jpg'
    console.log('event triggers')
}

function focusItem(){
    const focusPhoto = document.getElementsByClassName('photo')
    console.log(focusPhoto)
    for (const item of focusPhoto){
        item.setAttribute('tabindex', '0')
    }
    console.log('event triggers') 
}