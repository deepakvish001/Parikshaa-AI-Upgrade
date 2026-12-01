const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
let total = 0;
for (let i = 1; i <= n; i++) {
    total += Number(data[i]);
}
const avg = total / n;               // JS "/" already keeps the fraction
console.log(avg.toFixed(2));
