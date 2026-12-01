const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
let line = "";
let count = 0;
for (let x = 2; x <= n; x++) {
    let total = 1;
    for (let d = 2; d * d <= x; d++) {
        if (x % d === 0) {
            total += d;
            if (d !== x / d) {
                total += x / d;
            }
        }
    }
    if (total === x) {
        if (count > 0) {
            line += " ";
        }
        line += x;
        count++;
    }
}
console.log(count === 0 ? "NONE" : line);
