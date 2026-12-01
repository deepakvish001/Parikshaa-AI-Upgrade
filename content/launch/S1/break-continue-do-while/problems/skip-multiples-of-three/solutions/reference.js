const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
let line = "";
let first = true;
for (let i = 1; i <= n; i++) {
    if (i % 3 === 0) {
        continue;
    }
    if (!first) line += " ";
    line += String(i);
    first = false;
}
console.log(line);
