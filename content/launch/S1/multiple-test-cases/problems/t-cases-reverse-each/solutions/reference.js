// n can be up to 10^18, more than 2^53, so a Number would lose digits: use BigInt.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const t = Number(data[0]);
const out = [];
for (let i = 1; i <= t; i++) {
    let n = BigInt(data[i]);
    let rev = 0n;
    while (n > 0n) {
        rev = rev * 10n + n % 10n;
        n /= 10n;
    }
    out.push(rev.toString());
}
console.log(out.join("\n"));
