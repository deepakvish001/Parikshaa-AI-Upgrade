const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = BigInt(data[0]);   // up to 10^18, more than 2^53, so BigInt keeps every digit exact
let bestD = 0;
let bestC = -1;
for (let d = 0; d <= 9; d++) {
    let m = n;
    let c = 0;
    do {
        if (m % 10n === BigInt(d)) c++;
        m = m / 10n;   // BigInt division drops the remainder, like / on whole numbers in C
    } while (m > 0n);
    if (c > bestC) {
        bestD = d;
        bestC = c;
    }
}
console.log(bestD + " " + bestC);
