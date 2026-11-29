const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
const m = Number(data[1]);
const lines = [];
for (let i = 1; i <= n; i++) {
    let line = "";
    for (let j = 1; j <= m; j++) {
        if (j > 1) {
            line += " ";
        }
        line += String(i * j);
    }
    lines.push(line);
}
console.log(lines.join("\n"));
