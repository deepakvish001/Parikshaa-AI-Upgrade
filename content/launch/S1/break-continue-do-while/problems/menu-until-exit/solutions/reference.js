const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
let pos = 0;
let orders = 0;
let bill = 0;
let choice;
do {
    choice = Number(data[pos]);
    pos++;
    let price = 0;
    if (choice === 1) {
        price = 10;
    } else if (choice === 2) {
        price = 15;
    } else if (choice === 3) {
        price = 20;
    }
    if (price > 0) {
        orders++;
        bill += price;
    }
} while (choice !== 0);
console.log(orders + " " + bill);
