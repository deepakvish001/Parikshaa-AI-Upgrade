const tok = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
// Answers can reach 10^18: use BigInt for the math.
let pos = 0;
const n = BigInt(tok[pos++]), m = BigInt(tok[pos++]);
const q = Number(tok[pos++]);
const out = [];
for (let k = 0; k < q; k++) {
  const r = BigInt(tok[pos++]), c = BigInt(tok[pos++]);
  const ans = 0n;   // TODO: the number written on the tent in row r, column c
  out.push(ans.toString());
}
process.stdout.write(out.join("\n") + "\n");
