const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
const lines = [];
for (let i = 1; i <= n; i++) {
    const width = 2 * i - 1;
    let row = "";
    for (let s = 0; s < n - i; s++) {
        row += " ";
    }
    for (let k = 1; k <= width; k++) {
        if (k === 1 || k === width || i === n) {
            row += "*";
        } else {
            row += " ";
        }
    }
    lines.push(row);
}
console.log(lines.join("\n"));
