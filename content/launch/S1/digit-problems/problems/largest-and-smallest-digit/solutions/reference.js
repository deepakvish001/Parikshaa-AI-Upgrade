const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
// n can be 10^18, beyond 2^53, so a Number would lose digits: use BigInt (10n is the BigInt ten)
let n = BigInt(data[0]);
let largest = 0;
let smallest = 9;
if (n === 0n) {
    smallest = 0;
}
while (n > 0n) {
    const d = Number(n % 10n);
    if (d > largest) {
        largest = d;
    }
    if (d < smallest) {
        smallest = d;
    }
    n = n / 10n;
}
console.log(largest + " " + smallest);
