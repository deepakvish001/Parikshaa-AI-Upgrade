const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);
let p = 0;
const n = Number(data[p++]);
// px[i] = a[1] ^ ... ^ a[i], px[0] = 0. Values are below 2^30, so 32-bit ^ is exact.
const px = new Int32Array(n + 1);
for (let i = 1; i <= n; i++) px[i] = px[i - 1] ^ Number(data[p++]);
const total = px[n];
const q = Number(data[p++]);
const out = [];
for (let k = 0; k < q; k++) {
  const l = Number(data[p++]);
  const r = Number(data[p++]);
  const inside = px[r] ^ px[l - 1];
  out.push(inside + " " + (total ^ inside));
}
process.stdout.write(out.join("\n") + "\n");
