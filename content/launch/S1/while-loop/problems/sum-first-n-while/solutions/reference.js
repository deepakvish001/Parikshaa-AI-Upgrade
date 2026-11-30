const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
// the total is at most 500000500000, far below 2^53, so a Number holds it exactly
let total = 0;
let i = 1;
while (i <= n) {
    total += i;
    i++;
}
console.log(String(total));
