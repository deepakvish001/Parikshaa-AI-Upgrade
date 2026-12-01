const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const MOD = 1000000007n;
const n = Number(data[0]);
// Products reach about 10^18, past 2^53, so they are BigInt.
const a = new Array(n);
for (let i = 0; i < n; i++) a[i] = BigInt(data[1 + i]);
// pre[i] = a[0] * ... * a[i - 1] mod MOD
const pre = new Array(n + 1);
pre[0] = 1n;
for (let i = 0; i < n; i++) pre[i + 1] = pre[i] * a[i] % MOD;
const ans = new Array(n);
let suf = 1n;
for (let i = n - 1; i >= 0; i--) {
  ans[i] = pre[i] * suf % MOD;
  suf = suf * a[i] % MOD;
}
process.stdout.write(ans.join(" ") + "\n");
