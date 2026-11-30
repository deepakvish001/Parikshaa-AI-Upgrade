const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
const lines = [];
for (let r = 1; r <= 2 * n - 1; r++) {
    let i;
    if (r <= n) {
        i = r;
    } else {
        i = 2 * n - r;
    }
    let row = "";
    for (let j = 0; j < n - i; j++) row += " ";
    row += "*";
    if (i > 1) {
        for (let j = 0; j < 2 * i - 3; j++) row += " ";
        row += "*";
    }
    lines.push(row);
}
console.log(lines.join("\n"));
