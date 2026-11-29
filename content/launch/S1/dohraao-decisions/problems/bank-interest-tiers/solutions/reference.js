const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const p = Number(data[0]);   // at most 10^12, and p * 5 is at most 5 * 10^12: safe in a JS Number
let rate;
if (p >= 1000000) {
    rate = 5;
} else if (p >= 100000) {
    rate = 4;
} else {
    rate = 3;
}
const interest = Math.floor(p * rate / 100);
console.log(String(interest));
