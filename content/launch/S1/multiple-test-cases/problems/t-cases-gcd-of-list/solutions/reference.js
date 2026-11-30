// Lengths go up to 10^18, more than 2^53, so a Number would lose digits: use BigInt.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const t = Number(data[0]);
let pos = 1;
const out = [];
for (let c = 0; c < t; c++) {
    const n = Number(data[pos++]);
    let g = BigInt(data[pos++]);
    for (let i = 1; i < n; i++) {
        let a = g;
        let b = BigInt(data[pos++]);
        while (b > 0n) {
            const r = a % b;
            a = b;
            b = r;
        }
        g = a;
    }
    out.push(g.toString());
}
console.log(out.join("\n"));
