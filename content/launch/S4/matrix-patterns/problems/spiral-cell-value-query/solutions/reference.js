const tok = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
// Answers reach 10^18, beyond the 2^53 that a Number holds exactly, so the math uses BigInt.
let pos = 0;
const n = BigInt(tok[pos++]), m = BigInt(tok[pos++]);
const q = Number(tok[pos++]);
const mn = (a, b) => (a < b ? a : b);
const out = [];
for (let k = 0; k < q; k++) {
  const r = BigInt(tok[pos++]), c = BigInt(tok[pos++]);
  const d = mn(mn(r - 1n, c - 1n), mn(n - r, m - c));
  const before = 2n * d * (n + m) - 4n * d * d;
  const h = n - 2n * d, w = m - 2n * d;
  const rr = r - d, cc = c - d;
  let off;
  if (rr === 1n) off = cc - 1n;
  else if (cc === w) off = (w - 1n) + (rr - 1n);
  else if (rr === h) off = (w - 1n) + (h - 1n) + (w - cc);
  else off = 2n * (w - 1n) + (h - 1n) + (h - rr);
  out.push((before + off + 1n).toString());
}
process.stdout.write(out.join("\n") + "\n");
