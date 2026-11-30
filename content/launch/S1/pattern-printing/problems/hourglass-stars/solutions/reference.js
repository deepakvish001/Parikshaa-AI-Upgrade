const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
const lines = [];
for (let i = 1; i <= n; i++) {
    let row = "";
    for (let s = 0; s < i - 1; s++) {
        row += " ";
    }
    for (let k = 0; k < 2 * (n - i) + 1; k++) {
        row += "*";
    }
    lines.push(row);
}
for (let i = 2; i <= n; i++) {
    let row = "";
    for (let s = 0; s < n - i; s++) {
        row += " ";
    }
    for (let k = 0; k < 2 * i - 1; k++) {
        row += "*";
    }
    lines.push(row);
}
console.log(lines.join("\n"));
