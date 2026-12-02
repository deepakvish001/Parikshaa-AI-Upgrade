const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0], q = data[1];
function parity(x) {
  let c = 0;
  while (x) {
    x &= x - 1;
    c ^= 1;
  }
  return c;
}
// cz[i] = how many of the prefix parities p[0..i - 1] are 0; p[0] = 0 is the empty prefix.
// The counts stay below 2^53, so plain Numbers hold them exactly.
const cz = new Float64Array(n + 2);
cz[1] = 1;
let p = 0;
for (let i = 0; i < n; i++) {
  p ^= parity(data[2 + i]);
  cz[i + 2] = cz[i + 1] + (1 - p);
}
const out = [];
let pos = 2 + n;
for (let k = 0; k < q; k++) {
  const l = data[pos++], r = data[pos++];
  const m = r - l + 2;
  const z = cz[r + 2] - cz[l];
  const o = m - z;
  out.push((z * (z - 1) / 2 + o * (o - 1) / 2) + " " + z * o);
}
process.stdout.write(out.join("\n") + "\n");
