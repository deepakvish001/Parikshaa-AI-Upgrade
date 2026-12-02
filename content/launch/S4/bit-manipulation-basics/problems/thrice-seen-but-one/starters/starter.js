const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
// Amounts can pass 2^53, so read them as BigInt: BigInt(data[1 + i]).
const a = [];
for (let i = 0; i < n; i++) a.push(BigInt(data[1 + i]));
let ans = 0n;   // TODO: the amount that is on only 1 slip
process.stdout.write(ans.toString() + "\n");
