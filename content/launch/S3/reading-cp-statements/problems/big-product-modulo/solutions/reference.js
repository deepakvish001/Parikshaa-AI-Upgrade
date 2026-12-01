// A product of 2 residues reaches 1.0e18, far past 2^53, so the products use BigInt.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const M = 1000000007n;
let pos = 0;
const t = Number(data[pos++]);
const out = [];
for (let tc = 0; tc < t; tc++) {
  const n = Number(data[pos++]);
  let p = 1n;
  let pre = 0n;
  let q = 0n;
  for (let k = 0; k < n; k++) {
    let r = BigInt(data[pos++]) % M;
    if (r < 0n) r += M; // % keeps the sign of a negative value
    q = (q + r * pre) % M;
    pre = (pre + r) % M;
    p = (p * r) % M;
  }
  out.push(`${p} ${q}`);
}
process.stdout.write(out.join("\n") + "\n");
