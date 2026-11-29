const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
const lines = [];
for (let i = 1; i <= n; i++) {
    let row = "";
    for (let j = 1; j <= i; j++) {
        row += String.fromCharCode("A".charCodeAt(0) + j - 1);
    }
    lines.push(row);
}
console.log(lines.join("\n"));
