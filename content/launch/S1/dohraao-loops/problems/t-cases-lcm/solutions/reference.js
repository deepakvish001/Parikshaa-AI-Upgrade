const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const t = Number(data[0]);
let pos = 1;
const out = [];
for (let tc = 1; tc <= t; tc++) {
    const a = Number(data[pos]);
    const b = Number(data[pos + 1]);
    pos += 2;
    let x = a;
    let y = b;
    while (y !== 0) {   // a and b are at most 10^9, so a Number is exact here
        const r = x % y;
        x = y;
        y = r;
    }
    const g = x;
    // the lcm can reach 10^18, past 2^53, so the last multiply is done with BigInt
    out.push((BigInt(a / g) * BigInt(b)).toString());
}
console.log(out.join("\n"));
