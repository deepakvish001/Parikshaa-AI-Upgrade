const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
let count = 0;
for (let i = 1; i * i <= n; i++) {
    if (n % i === 0) {
        if (i === n / i) {
            count += 1;
        } else {
            count += 2;
        }
    }
}
console.log(count);
