const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
// BigInt: n can be 10^18, above 2^53
let n = BigInt(data[0]);
let rounds = 0;
while (n >= 10n) {                       // outer loop: one round per digit sum
    let s = 0n;
    while (n > 0n) {                     // inner loop: add up the digits of n
        s = s + n % 10n;
        n = n / 10n;
    }
    n = s;
    rounds++;
}
console.log(rounds + " " + n.toString());
