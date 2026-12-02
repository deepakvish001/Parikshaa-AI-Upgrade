const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);
const MOD = 1000000007n;
// Products of 2 numbers below MOD reach about 10^18, past 2^53, so the arithmetic is in BigInt.
function tenthPower(x) {
  const x2 = (x * x) % MOD;
  const x4 = (x2 * x2) % MOD;
  const x8 = (x4 * x4) % MOD;
  return (x8 * x2) % MOD;
}
const q = Number(data[0]);
const out = [];
for (let i = 0; i < q; i++) {
  const a = BigInt(data[1 + 2 * i]) % MOD;
  const b = data[2 + 2 * i];
  const pw = [1n];
  for (let d = 1; d < 10; d++) pw.push((pw[d - 1] * a) % MOD);
  // Horner on the digits: if r = a^p, then a^(10p + d) = r^10 * a^d.
  let r = 1n;
  for (let j = 0; j < b.length; j++) r = (tenthPower(r) * pw[b.charCodeAt(j) - 48]) % MOD;
  out.push(r.toString());
}
process.stdout.write(out.join("\n") + "\n");
