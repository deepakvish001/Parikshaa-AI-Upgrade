// The values never move; off (0..n-1) is how far the ticker has scrolled right. k reaches
// 10^18, past 2^53, so it is reduced as a BigInt first; after that every number is small.
// JavaScript's % keeps the sign of the left side, so a negative remainder gets + n.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
let p = 0;
const n = Number(data[p++]), q = Number(data[p++]);
const N = BigInt(n);
const b = new Array(n);
for (let i = 0; i < n; i++) b[i] = data[p++];
let off = 0;
const out = [];
for (let k = 0; k < q; k++) {
  const t = data[p++];
  if (t === "1") {
    const s = Number(BigInt(data[p++]) % N);
    off = (((off + s) % n) + n) % n;
  } else if (t === "2") {
    const pos = Number(data[p++]);
    b[(pos - 1 - off + n) % n] = data[p++];
  } else {
    const pos = Number(data[p++]);
    out.push(b[(pos - 1 - off + n) % n]);
  }
}
process.stdout.write(out.join("\n") + "\n");
