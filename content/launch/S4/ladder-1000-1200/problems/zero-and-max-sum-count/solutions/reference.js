const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);
// n and k reach 10^18, beyond the exact range of a JavaScript number, so use BigInt.
const MOD = 1000000007n;
const t = Number(data[0]);
const out = [];
for (let c = 0; c < t; c++) {
  let base = BigInt(data[1 + 2 * c]) % MOD;
  let e = BigInt(data[2 + 2 * c]);
  let ans = 1n;
  while (e > 0n) {
    if (e & 1n) ans = (ans * base) % MOD;
    base = (base * base) % MOD;
    e >>= 1n;
  }
  out.push(ans.toString());
}
process.stdout.write(out.join("\n") + "\n");
