const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
// BigInt: a and b can be up to 10^18, above 2^53, where Number loses exactness
let a = BigInt(data[0]), b = BigInt(data[1]);
while (b !== 0n) {
    const r = a % b;
    a = b;
    b = r;
}
console.log(a.toString());
