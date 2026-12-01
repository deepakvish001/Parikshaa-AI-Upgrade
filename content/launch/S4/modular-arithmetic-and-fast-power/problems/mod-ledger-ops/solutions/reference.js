const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);
const MOD = 1000000007n;
const q = Number(data[0]);
// x can be 10^18 and a product of two remainders can be about 10^18: both pass 2^53, the exact
// range of a JavaScript number, so the arithmetic is done in BigInt.
let v = 0n;
const out = [];
for (let i = 0; i < q; i++) {
  const op = data[1 + 2 * i];
  const r = BigInt(data[2 + 2 * i]) % MOD; // reduce x first: now 0 <= r < MOD
  if (op === "+") v = (v + r) % MOD;
  else if (op === "-") v = (v - r + MOD) % MOD;
  else v = (v * r) % MOD;
  out.push(v.toString());
}
process.stdout.write(out.join("\n") + "\n");
