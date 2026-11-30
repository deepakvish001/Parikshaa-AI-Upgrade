const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const L = Number(data[0]);
const n = Number(data[1]);
let count = 0;
let total = 0;   // at most 10^14, far below 2^53, so a Number is exact
for (let i = 0; i < n; i++) {
    const x = Number(data[2 + i]);
    if (total + x > L) {
        break;
    }
    total += x;
    count++;
}
console.log(count + " " + total);
