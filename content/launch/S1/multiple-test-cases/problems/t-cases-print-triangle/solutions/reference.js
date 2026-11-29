const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const t = Number(data[0]);
const lines = [];
for (let tc = 1; tc <= t; tc++) {
    const n = Number(data[tc]);
    if (tc > 1) {
        lines.push("");
    }
    for (let i = 1; i <= n; i++) {
        let row = "";
        for (let j = 1; j <= i; j++) {
            row += "*";
        }
        lines.push(row);
    }
}
console.log(lines.join("\n"));
