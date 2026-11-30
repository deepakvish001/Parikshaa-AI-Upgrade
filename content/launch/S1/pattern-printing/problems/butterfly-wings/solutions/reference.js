const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
const lines = [];
for (let r = 1; r <= 2 * n; r++) {
    let i;
    if (r <= n) {
        i = r;
    } else {
        i = 2 * n + 1 - r;
    }
    const gap = 2 * (n - i);
    let row = "";
    for (let j = 0; j < i; j++) row += "*";
    for (let j = 0; j < gap; j++) row += " ";
    for (let j = 0; j < i; j++) row += "*";
    lines.push(row);
}
console.log(lines.join("\n"));
