// fact[i - 1] * i can reach about 10^15, which is below 2^53, so Number multiplication is still exact here.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const MOD = 1000000007;
const t = Number(data[0]);
const ns = [];
let top = 0;
for (let k = 0; k < t; k++) {
  const n = Number(data[1 + k]);
  ns.push(n);
  if (n > top) top = n;
}
const fact = new Float64Array(top + 1);
fact[0] = 1;
for (let i = 1; i <= top; i++) fact[i] = (fact[i - 1] * i) % MOD;
const out = ns.map((n) => fact[n]);
process.stdout.write(out.join("\n") + "\n");
