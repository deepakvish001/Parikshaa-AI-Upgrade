const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const r = Number(data[0]);
const c = Number(data[1]);
const lines = [];
for (let i = 1; i <= r; i++) {
    let row = "";
    for (let j = 1; j <= c; j++) {
        if (i === 1 || i === r || j === 1 || j === c) {
            row += "*";
        } else {
            row += " ";
        }
    }
    lines.push(row);
}
console.log(lines.join("\n"));
