const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
const lines = [];
for (let r = 0; r < n; r++) {
    let v = 1;
    let row = "1";
    for (let k = 0; k < r; k++) {
        v = v * (r - k) / (k + 1);   // the largest product is about 1.4 * 10^12, far below 2^53, so Number is exact
        row += " " + v;
    }
    lines.push(row);
}
console.log(lines.join("\n"));
