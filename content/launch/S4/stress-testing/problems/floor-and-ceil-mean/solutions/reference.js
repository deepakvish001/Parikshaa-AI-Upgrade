const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);
const n = BigInt(data[0]);
// The sum can reach 2 * 10^17, past 2^53, so BigInt keeps it exact.
let s = 0n;
for (let i = 1; i <= Number(n); i++) s += BigInt(data[i]);
// BigInt "/" rounds towards 0; step down (floor) or up (ceil) when it rounded the wrong way.
let lo = s / n;
let hi = s / n;
if (s % n !== 0n && s < 0n) lo -= 1n;
if (s % n !== 0n && s > 0n) hi += 1n;
process.stdout.write(`${lo} ${hi}\n`);
