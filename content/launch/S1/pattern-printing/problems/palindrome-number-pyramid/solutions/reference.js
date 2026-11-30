const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
const lines = [];
for (let i = 1; i <= n; i++) {
    let row = "";
    for (let s = 0; s < n - i; s++) {
        row += " ";
    }
    for (let d = 1; d <= i; d++) {
        row += d;
    }
    for (let d = i - 1; d >= 1; d--) {
        row += d;
    }
    lines.push(row);
}
console.log(lines.join("\n"));
