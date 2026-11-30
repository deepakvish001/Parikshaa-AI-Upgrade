const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
let low = 1000000001;
let best = 0;
for (let i = 1; i <= n; i++) {
    const p = Number(data[i]);
    if (p - low > best) {
        best = p - low;
    }
    if (p < low) {
        low = p;
    }
}
console.log(best);
