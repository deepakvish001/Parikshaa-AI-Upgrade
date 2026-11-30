const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
// BigInt: n and x go above 2^53, where Number loses exact digits
const n = BigInt(data[0]);
let x = 1n;
let count = 0;
while (x <= n) {
    x = 2n * x + 1n;
    count = count + 1;
}
console.log(x.toString() + " " + count);
