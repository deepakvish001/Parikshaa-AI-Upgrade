const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
let total = 0;
const out = [];
for (let i = 1; i <= n; i++) {
    const x = Number(data[i]);
    total += x;
    out.push(String(total));
}
console.log(out.join("\n"));
