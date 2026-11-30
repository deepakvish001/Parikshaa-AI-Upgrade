const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
const lines = [];
for (let i = 1; i <= n; i++) {
    let row = "";
    for (let j = 1; j <= n; j++) {
        const k = Math.min(i, j, n + 1 - i, n + 1 - j);
        const lo = k;
        const hi = n + 1 - k;
        const m = n - 2 * (k - 1);
        const s = n * n - m * m + 1;
        let v;
        if (i === lo) {
            v = s + (j - lo);
        } else if (j === hi) {
            v = s + (m - 1) + (i - lo);
        } else if (i === hi) {
            v = s + 2 * (m - 1) + (hi - j);
        } else {
            v = s + 3 * (m - 1) + (hi - i);
        }
        if (j > 1) row += " ";
        row += String(v);
    }
    lines.push(row);
}
console.log(lines.join("\n"));
