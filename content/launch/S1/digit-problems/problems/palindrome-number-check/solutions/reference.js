const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
// n and its reverse can pass 2^53, so a Number would lose digits: use BigInt (10n is the BigInt ten)
let n = BigInt(data[0]);
const original = n;
let rev = 0n;
while (n > 0n) {
    rev = rev * 10n + n % 10n;
    n = n / 10n;
}
if (rev === original) {
    console.log("YES");
} else {
    console.log("NO");
}
