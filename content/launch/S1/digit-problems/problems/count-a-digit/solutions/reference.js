const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
// n can be 10^18, beyond 2^53, so a Number would lose digits: use BigInt (10n is the BigInt ten)
let n = BigInt(data[0]);
const d = Number(data[1]);
let count = 0;
if (n === 0n && d === 0) {
    count = 1;
}
while (n > 0n) {
    const last = Number(n % 10n);
    if (last === d) {
        count++;
    }
    n = n / 10n;
}
console.log(count);
