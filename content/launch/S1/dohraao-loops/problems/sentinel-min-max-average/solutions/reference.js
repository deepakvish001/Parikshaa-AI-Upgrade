const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
let pos = 0;
let total = 0;   // at most 10^11 in size, far below 2^53, so a Number is exact
let count = 0;
let x = Number(data[pos++]);
let lo = x;
let hi = x;
while (x !== 1000001) {
    total += x;
    count++;
    if (x < lo) lo = x;
    if (x > hi) hi = x;
    x = Number(data[pos++]);
}
console.log(lo + " " + hi + " " + (total / count).toFixed(2));
