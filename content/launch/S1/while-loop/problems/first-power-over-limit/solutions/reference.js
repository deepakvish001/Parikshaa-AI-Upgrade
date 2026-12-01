const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
// BigInt: L can be 10^18, above 2^53. BigInt division of positive numbers rounds down, like C++.
const a = BigInt(data[0]), L = BigInt(data[1]);
let k = 1;
let p = a;
while (p <= L / a) {
    p = p * a;
    k++;
}
if (p <= L) {
    k++;
}
console.log(k);
