const tokens = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const MOD = 1000000007;
const q = Number(tokens[0]);
const out = [];
for (let k = 0; k < q; k++) {
  const n = BigInt(tokens[1 + k]);   // n can be up to 10^18, above 2^53: keep it a BigInt
  out.push(0);   // TODO: F(n) mod MOD
}
process.stdout.write(out.join("\n") + "\n");
