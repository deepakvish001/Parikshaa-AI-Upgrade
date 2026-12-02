const tok = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
// Locker numbers and k go up to 10^18, past 2^53, so read them as BigInt.
let pos = 0;
const n = Number(tok[pos++]), q = Number(tok[pos++]);
const t = [];   // the taken locker numbers, as written
for (let i = 0; i < n; i++) t.push(BigInt(tok[pos++]));
// TODO: prepare what you need from t here
const out = [];
for (let j = 0; j < q; j++) {
  const k = BigInt(tok[pos++]);
  out.push("0");   // TODO: the k-th smallest free locker number
}
process.stdout.write(out.join("\n") + "\n");
