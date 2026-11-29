const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const p = Number(data[0]);
const x = Number(data[1]);
const y = Number(data[2]);
const priceA = p - x;
const priceB = p - Math.floor(p * y / 100);   // JS "/" keeps the fraction, so cut the discount
if (priceB < priceA) {
    console.log("B");
    console.log(priceB);
} else {
    console.log("A");
    console.log(priceA);
}
