const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
let total = 0;
for (let i = 1; i <= n; i++) {                      // fix 1: <= n, so all n marks are read
    total += Number(data[i]);
}
const average = total / n;                          // fix 2: no Math.floor, keep the decimal part
console.log(average.toFixed(2));
