const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
const lines = [];
for (let i = 1; i <= n; i++) {
    const spaces = n - i;
    const stars = 2 * i - 1;
    let row = "";
    for (let s = 1; s <= spaces; s++) {
        row += " ";
    }
    for (let t = 1; t <= stars; t++) {
        row += "*";
    }
    lines.push(row);
}
console.log(lines.join("\n"));
