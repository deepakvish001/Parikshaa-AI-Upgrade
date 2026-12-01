const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
let count = 0;
for (let x = 1; x <= n; x++) {
    let m = x;
    let s = 0;
    let p = 1;
    while (m > 0) {
        const d = m % 10;
        s += d;
        p *= d;
        m = Math.floor(m / 10);   // JavaScript / gives a decimal, so drop the part after the point
    }
    if (s === p) count++;
}
console.log(String(count));
