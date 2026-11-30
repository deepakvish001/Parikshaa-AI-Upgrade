const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
const jobs = [];
for (let i = 0; i < n; i++) jobs.push([BigInt(data[1 + 2 * i]), BigInt(data[2 + 2 * i])]);
// t_a * w_b can reach 10^18, far past 2^53, so the products are BigInt.
jobs.sort((a, b) => {
  const l = a[0] * b[1], r = b[0] * a[1];
  return l < r ? -1 : l > r ? 1 : 0;
});
const MOD = 1000000007n;
let clock = 0n, total = 0n;
for (const [t, w] of jobs) {
  clock += t;
  total = (total + w * clock) % MOD;
}
process.stdout.write(total.toString() + "\n");
