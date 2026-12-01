const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const MOD = 1000000007n;
const n = Number(data[0]);
const a = [];
for (let i = 0; i < n; i++) a.push(BigInt(data[1 + i]));
const ans = new Array(n).fill(0n);
// TODO: ans[i] = the product of every a[j] with j != i, mod MOD
process.stdout.write(ans.join(" ") + "\n");
