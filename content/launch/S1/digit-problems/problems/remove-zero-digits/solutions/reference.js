const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
// n can be 10^18, beyond 2^53, so a Number would lose digits: use BigInt (10n is the BigInt ten)
let n = BigInt(data[0]);
let result = 0n;
let place = 1n;
while (n > 0n) {
    const d = n % 10n;
    if (d !== 0n) {
        result = result + d * place;
        place = place * 10n;
    }
    n = n / 10n;
}
console.log(result.toString());
