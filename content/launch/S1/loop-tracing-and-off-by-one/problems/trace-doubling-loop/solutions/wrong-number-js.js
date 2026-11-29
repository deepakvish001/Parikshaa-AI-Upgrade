const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
// Number instead of BigInt: above 2^53, x loses its last digits
const n = Number(data[0]);
let x = 1;
let count = 0;
while (x <= n) {
    x = 2 * x + 1;
    count = count + 1;
}
console.log(x + " " + count);
