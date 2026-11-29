const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const t = Number(data[0]);
let pos = 1;
const out = [];
for (let tc = 1; tc <= t; tc++) {
    const n = Number(data[pos]);
    const p = Number(data[pos + 1]);
    pos += 2;
    let passed = 0;
    for (let i = 0; i < n; i++) {
        if (Number(data[pos]) >= p) {
            passed++;
        }
        pos += 1;
    }
    out.push(String(passed));
}
console.log(out.join("\n"));
