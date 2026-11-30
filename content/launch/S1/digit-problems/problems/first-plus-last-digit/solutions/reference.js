const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
// n can be 10^18, beyond 2^53, so a Number would lose digits: use BigInt (10n is the BigInt ten)
let n = BigInt(data[0]);
const last = n % 10n;
while (n >= 10n) {
    n = n / 10n;
}
const first = n;
console.log((first + last).toString());
