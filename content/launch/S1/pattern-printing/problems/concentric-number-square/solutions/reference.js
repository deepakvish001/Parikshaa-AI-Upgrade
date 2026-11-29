const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
const lines = [];
for (let i = 1; i <= n; i++) {
    let row = "";
    for (let j = 1; j <= n; j++) {
        const k = Math.min(i, j, n + 1 - i, n + 1 - j);
        if (j > 1) row += " ";
        row += String(k);
    }
    lines.push(row);
}
console.log(lines.join("\n"));
