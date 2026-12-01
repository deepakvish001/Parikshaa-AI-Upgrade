const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
// n can be 10^18, beyond 2^53, so a Number would lose digits: use BigInt (10n is the BigInt ten)
let n = BigInt(data[0]);
let total = 0;
while (n > 0n) {
    const d = Number(n % 10n);  // one digit is small, so a Number is fine for it
    total = total + d;
    n = n / 10n;
}
console.log(total);
