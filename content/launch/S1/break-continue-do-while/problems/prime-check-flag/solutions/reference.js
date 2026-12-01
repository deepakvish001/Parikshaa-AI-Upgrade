const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
let isPrime = true;
if (n === 1) {
    isPrime = false;
}
for (let d = 2; d * d <= n; d++) {
    if (n % d === 0) {
        isPrime = false;
        break;
    }
}
if (isPrime) {
    console.log("PRIME");
} else {
    console.log("NOT PRIME");
}
