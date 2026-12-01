const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
const lines = [];
let k = 1;
for (let i = 1; i <= n; i++) {
    let row = "";
    for (let j = 1; j <= i; j++) {
        if (j > 1) {
            row += " ";
        }
        row += k;
        k++;
    }
    lines.push(row);
}
console.log(lines.join("\n"));
