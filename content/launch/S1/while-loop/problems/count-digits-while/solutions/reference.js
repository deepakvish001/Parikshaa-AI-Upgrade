const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
// n can be 10^18, beyond 2^53, so a Number would lose digits: use BigInt (10n is the BigInt ten)
let n = BigInt(data[0]);
let count = 0;
if (n === 0n) {
    count = 1;
}
while (n > 0n) {
    n = n / 10n;
    count++;
}
console.log(count);
