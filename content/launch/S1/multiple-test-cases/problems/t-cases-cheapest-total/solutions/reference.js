// The cost can reach about 10^18, more than 2^53, so a Number would lose digits: use BigInt.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const t = Number(data[0]);
const out = [];
for (let i = 0; i < t; i++) {
    const n = BigInt(data[1 + 3 * i]);
    const a = BigInt(data[2 + 3 * i]);
    const b = BigInt(data[3 + 3 * i]);
    const pack = b < 3n * a ? b : 3n * a;
    const cost = (n / 3n) * pack + (n % 3n) * a;
    out.push(cost.toString());
}
console.log(out.join("\n"));
