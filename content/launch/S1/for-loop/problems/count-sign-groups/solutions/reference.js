const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
let pos = 0, neg = 0, zero = 0;
for (let i = 1; i <= n; i++) {
    const x = Number(data[i]);
    if (x > 0) {
        pos++;
    } else if (x < 0) {
        neg++;
    } else {
        zero++;
    }
}
console.log(pos + " " + neg + " " + zero);
