const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0], k = data[1];
const t = data.slice(2, 2 + n);
// 2 monotonic deques of positions, kept in typed arrays with a head and a tail index.
const maxd = new Int32Array(n), mind = new Int32Array(n);
let mh = 0, mt = 0, nh = 0, nt = 0;
let best = 0, left = 0;
for (let right = 0; right < n; right++) {
  const v = t[right];
  while (mt > mh && t[maxd[mt - 1]] <= v) mt--;
  maxd[mt++] = right;
  while (nt > nh && t[mind[nt - 1]] >= v) nt--;
  mind[nt++] = right;
  while (t[maxd[mh]] - t[mind[nh]] > k) {
    left++;
    if (maxd[mh] < left) mh++;
    if (mind[nh] < left) nh++;
  }
  if (right - left + 1 > best) best = right - left + 1;
}
process.stdout.write(best + "\n");
