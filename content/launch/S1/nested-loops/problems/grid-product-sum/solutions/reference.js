const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
const m = Number(data[1]);
let total = 0;
for (let i = 1; i <= n; i++) {
    for (let j = 1; j <= m; j++) {
        total += i * j;
    }
}
console.log(String(total));
