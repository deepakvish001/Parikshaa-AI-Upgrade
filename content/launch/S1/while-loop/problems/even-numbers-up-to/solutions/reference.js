const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
let line = "";
let i = 2;
while (i <= n) {
    if (i > 2) line += " ";
    line += i;
    i += 2;
}
console.log(line);
