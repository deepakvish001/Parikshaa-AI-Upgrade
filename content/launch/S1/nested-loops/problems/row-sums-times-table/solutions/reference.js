const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
const lines = [];
for (let i = 1; i <= n; i++) {
    let rowSum = 0;
    for (let j = 1; j <= n; j++) {
        rowSum += i * j;
    }
    lines.push(String(rowSum));
}
console.log(lines.join("\n"));
