const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
const lines = [];
for (let i = 1; i <= n; i++) {
    let row = "";
    for (let k = n; k >= i; k--) {
        if (k < n) {
            row += " ";
        }
        row += String(k);
    }
    lines.push(row);
}
console.log(lines.join("\n"));
