const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
const lines = [];
for (let i = 1; i <= n; i++) {
    let row = "";
    for (let j = 1; j <= i; j++) {
        const d = (i + j) % 2 === 0 ? 0 : 1;   // 0 and 1 swapped: row 1 starts with 0
        if (j > 1) {
            row += " ";
        }
        row += d;
    }
    lines.push(row);
}
console.log(lines.join("\n"));
