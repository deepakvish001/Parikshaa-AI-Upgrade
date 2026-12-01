const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
let count = 0;
for (let x = 2; x <= n; x++) {
    let isPrime = true;
    for (let d = 2; d * d <= x; d++) {
        if (x % d === 0) {
            isPrime = false;
            break;
        }
    }
    if (isPrime) {
        count++;
    }
}
console.log(count);
