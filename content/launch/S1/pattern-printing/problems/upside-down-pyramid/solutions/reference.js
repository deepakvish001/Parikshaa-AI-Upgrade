const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
const lines = [];
for (let i = 1; i <= n; i++) {
    const spaces = i - 1;
    const stars = 2 * (n - i) + 1;
    let row = "";
    for (let s = 0; s < spaces; s++) {
        row += " ";
    }
    for (let s = 0; s < stars; s++) {
        row += "*";
    }
    lines.push(row);
}
console.log(lines.join("\n"));
