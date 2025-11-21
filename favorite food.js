let form = document.getElementById("fastfoodForm")
form.addEventListener('submit',addFood)

function addFood(e) {
    e.preventDefault()
    console.log("Favorite food has been added to the list")
    let nameInput = document.getElementById("fastfood")
   let enteredName = nameInput.value 
   console.log(enteredName)
   let breakfastInput = document.getElementById("breakfastfood")
   let enteredBreakfast = breakfastInput.value
   let lunchInput = document.getElementById("lunchFood")
   let enteredLunch = lunchInput.value
   let newFood = {name:enteredName,breakfast:enteredBreakfast ,lunch:enteredLunch}
   console.log(newFood)
   let foodArray =[]
   foodArray.push(newFood)
   displayfoods(foodArray)

}

let container = document.getElementById('fastfoodContainer')


function displayfoods(foods){
    for(const food  of foods){ 

 let fastfoodItem  =document.createElement('li')
fastfoodItem.textContent = "Fastfood: " + food.name
fastfoodContainer.appendChild(fastfoodItem)
let breakfastItem  =document.createElement('li')
breakfastItem.textContent = "Breakfast: " + food.breakfast
fastfoodContainer.appendChild(breakfastItem)
let lunchItem  =document.createElement('li')
lunchItem.textContent = "Lunch: " + food.lunch
fastfoodContainer.appendChild(lunchItem)
alert("Your favourite foods were submitted")
}


}