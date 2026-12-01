const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const MOD = 1000000007;
const q = data[0];
// TODO: prepare what you need before the queries
const out = [];
for (let k = 0; k < q; k++) {
  const n = data[1 + 2 * k], r = data[2 + 2 * k];
  out.push(0);   // TODO: C(n, r) mod MOD
}
process.stdout.write(out.join("\n") + "\n");
