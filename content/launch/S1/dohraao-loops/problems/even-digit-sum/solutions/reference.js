const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
let n = BigInt(data[0]);   // n can be 10^18, more than 2^53, so it is a BigInt
let total = 0n;
while (n > 0n) {
    const d = n % 10n;
    if (d % 2n === 0n) {
        total += d;
    }
    n /= 10n;
}
console.log(String(total));
