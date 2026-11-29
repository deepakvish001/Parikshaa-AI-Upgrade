const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
let total = 0;
let sign = 1;
for (let i = 1; i <= n; i++) {
    total += sign * i;
    sign = -sign;
}
console.log(String(total));
