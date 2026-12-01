const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
// n can be 10^18, beyond 2^53, so a Number would lose digits: use BigInt (16n is the BigInt sixteen)
let n = BigInt(data[0]);
let out = "";
let p = 1n;
while (p * 16n <= n) {
    p = p * 16n;
}
while (p > 0n) {
    const d = n / p;
    if (d < 10n) out += d.toString();
    else out += String.fromCharCode(65 + Number(d) - 10);   // 65 is "A"
    n = n % p;
    p = p / 16n;
}
console.log(out);
