const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
// n and its reverse can pass 2^53, so a Number would lose digits: use BigInt (10n is the BigInt ten)
let n = BigInt(data[0]);
let rev = 0n;
while (n > 0n) {
    const d = n % 10n;
    rev = rev * 10n + d;
    n = n / 10n;
}
console.log(rev.toString());
