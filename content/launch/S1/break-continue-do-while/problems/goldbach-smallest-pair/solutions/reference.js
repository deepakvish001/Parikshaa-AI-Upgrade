const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
let p, q = 0;
for (p = 2; p <= Math.floor(n / 2); p++) {
    q = n - p;
    let pPrime = true;
    for (let d = 2; d * d <= p; d++) {
        if (p % d === 0) {
            pPrime = false;
            break;
        }
    }
    if (!pPrime) {
        continue;
    }
    let qPrime = true;
    for (let d = 2; d * d <= q; d++) {
        if (q % d === 0) {
            qPrime = false;
            break;
        }
    }
    if (qPrime) {
        break;
    }
}
console.log(p + " " + q);
