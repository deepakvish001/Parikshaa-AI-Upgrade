const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0], q = data[1];
// px[i] = XOR of the first i codes. px[0] = 0. Codes are below 2^30, so ^ on 32-bit ints is exact.
const px = new Int32Array(n + 1);
for (let i = 1; i <= n; i++) px[i] = px[i - 1] ^ data[1 + i];
const out = [];
for (let k = 0, pos = 2 + n; k < q; k++, pos += 2) {
  const l = data[pos], r = data[pos + 1];
  out.push(px[r] ^ px[l - 1]);
}
process.stdout.write(out.join("\n") + "\n");
