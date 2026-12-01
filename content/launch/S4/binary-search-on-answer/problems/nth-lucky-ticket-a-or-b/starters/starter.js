// Answers can reach 10^18, past 2^53: use BigInt for the numbers you compute.
const tok = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const q = Number(tok[0]);
const out = [];
let pos = 1;
for (let t = 0; t < q; t++) {
  const n = BigInt(tok[pos]), a = BigInt(tok[pos + 1]), b = BigInt(tok[pos + 2]);
  pos += 3;
  let ans = 0n;
  // TODO: the n-th positive integer divisible by a or by b
  out.push(ans.toString());
}
process.stdout.write(out.join("\n") + "\n");
