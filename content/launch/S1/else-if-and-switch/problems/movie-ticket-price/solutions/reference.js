const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const age = Number(data[0]), d = Number(data[1]), h = Number(data[2]);
let price;
if (age < 12) {
    price = 100;
} else if (age >= 60) {
    price = 120;
} else {
    price = (d === 6 || d === 7) ? 200 : 150;
}
if (h >= 22) {
    price = price - 30;
}
console.log(price);
