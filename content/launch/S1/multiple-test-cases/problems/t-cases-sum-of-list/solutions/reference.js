const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const t = Number(data[0]);
let pos = 1;
const out = [];
for (let tc = 1; tc <= t; tc++) {
    const n = Number(data[pos]);
    pos += 1;
    let total = 0;   // at most 2 * 10^14 in size, far below 2^53, so a Number is exact
    for (let i = 0; i < n; i++) {
        total += Number(data[pos]);
        pos += 1;
    }
    out.push(String(total));
}
console.log(out.join("\n"));
