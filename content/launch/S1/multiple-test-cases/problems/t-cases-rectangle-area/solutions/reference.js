const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const t = Number(data[0]);
let pos = 1;
const out = [];
for (let tc = 1; tc <= t; tc++) {
    // the area can reach 10^18, past 2^53, so a Number would lose digits: use BigInt
    const l = BigInt(data[pos]);
    const w = BigInt(data[pos + 1]);
    pos += 2;
    out.push((l * w).toString());
}
console.log(out.join("\n"));
