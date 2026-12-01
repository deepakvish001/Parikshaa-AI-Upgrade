const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
let m = n + 1;
while (true) {
    let isPrime = true;
    for (let d = 2; d * d <= m; d++) {
        if (m % d === 0) {
            isPrime = false;
            break;
        }
    }
    if (isPrime) {
        break;
    }
    m++;
}
console.log(m);
