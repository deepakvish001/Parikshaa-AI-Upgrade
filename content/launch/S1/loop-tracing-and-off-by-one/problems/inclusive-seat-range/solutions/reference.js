const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const f = Number(data[0]);
const l = Number(data[1]);
let count = 0;
let total = 0;   // at most 500000500000: safe in a JavaScript Number
for (let i = f; i <= l; i++) {  // seats f, f + 1, ..., l (both ends included)
    count++;
    total += i;
}
console.log(count + " " + total);
