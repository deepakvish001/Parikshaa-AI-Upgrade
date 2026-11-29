const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
let total = 0;
for (let i = 1; i * i <= n; i++) {
    if (n % i === 0) {
        total += i;
        if (i !== n / i) {
            total += n / i;
        }
    }
}
total -= n;
console.log(total === n ? "PERFECT" : "NOT PERFECT");
