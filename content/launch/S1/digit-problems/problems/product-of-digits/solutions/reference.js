const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
// n can be 10^18 and the product 9^18, both beyond 2^53, so use BigInt (10n is the BigInt ten)
let n = BigInt(data[0]);
let prod = 1n;
while (n > 0n) {
    const d = n % 10n;
    prod = prod * d;
    n = n / 10n;
}
console.log(prod.toString());
