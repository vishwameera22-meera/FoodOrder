let cart = [];
let total = 0;

function addToCart(item, price) {

    cart.push({
        item: item,
        price: price
    });

    total += price;

    displayCart();
}

function displayCart() {

    let cartDiv = document.getElementById("cartItems");

    cartDiv.innerHTML = "";

    cart.forEach(function(food){

        cartDiv.innerHTML += `
        <p>${food.item} - ₹${food.price}</p>
        `;

    });

    document.getElementById("total").innerHTML =
    "Total : ₹" + total;

}

function placeOrder(){

    if(cart.length==0){

        alert("Your cart is empty!");

        return;
    }

    alert(
        "Order Placed Successfully!\n\nTotal Amount : ₹"+total
    );

    cart=[];

    total=0;

    displayCart();

}
console.log("Order backend loaded successfully.");