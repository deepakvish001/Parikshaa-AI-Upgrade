const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
const lines = [];
for (let i = 1; i <= n; i++) {
    const other = n + 1 - i;
    let last;
    if (i > other) {
        last = i;
    } else {
        last = other;
    }
    let row = "";
    for (let j = 1; j <= last; j++) {
        if (j === i) {                  // only the first diagonal: the line from top-right to bottom-left is missing
            row += "*";
        } else {
            row += " ";
        }
    }
    lines.push(row);
}
console.log(lines.join("\n"));
