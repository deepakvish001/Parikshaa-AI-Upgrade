const tokens = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const MOD = 1000000007;
let pos = 0;
const q = Number(tokens[pos++]);
const out = [];
for (let k = 0; k < q; k++) {
  const a = BigInt(tokens[pos++]);   // a can be up to 10^18: keep it a BigInt until you reduce it
  const b = Number(tokens[pos++]), c = Number(tokens[pos++]);
  out.push(0);   // TODO: a^(b^c) mod MOD
}
process.stdout.write(out.join("\n") + "\n");
