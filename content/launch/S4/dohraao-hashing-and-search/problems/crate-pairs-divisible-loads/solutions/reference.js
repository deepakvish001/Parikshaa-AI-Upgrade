const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
let pos = 0;
const n = data[pos++], k = data[pos++];
// cnt[r] = how many crates leave remainder r; loads and k are at most 10^9, so Numbers are exact
const cnt = new Map();
for (let i = 0; i < n; i++) {
  const r = data[pos++] % k;
  cnt.set(r, (cnt.get(r) || 0) + 1);
}
let pairs = 0;
for (const [r, c] of cnt) {
  const s = (k - r) % k;
  if (r === s) pairs += Math.floor(c / 2);
  else if (r < s) pairs += Math.min(c, cnt.get(s) || 0);
}
process.stdout.write(pairs + "\n");
