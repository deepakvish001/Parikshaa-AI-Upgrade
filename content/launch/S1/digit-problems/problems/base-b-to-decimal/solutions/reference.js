const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
// x can have 18 digits, beyond 2^53, so a Number would lose digits: use BigInt
const b = BigInt(data[0]);
let x = BigInt(data[1]);
let value = 0n;
let place = 1n;
while (x > 0n) {
    const d = x % 10n;
    value = value + d * place;
    place = place * b;
    x = x / 10n;
}
console.log(value.toString());
