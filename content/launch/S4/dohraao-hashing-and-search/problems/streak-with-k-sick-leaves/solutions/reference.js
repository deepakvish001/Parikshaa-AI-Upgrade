const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
// Days and k are at most 10^9, and the answer at most about 1.0002 * 10^9: plain Numbers are exact.
let pos = 0;
const n = data[pos++], k = data[pos++];
const t = new Float64Array(n);
for (let i = 0; i < n; i++) t[i] = data[pos++];
t.sort();   // a typed array sorts by value
const d = [];   // present days, sorted, each once
for (const x of t) if (d.length === 0 || d[d.length - 1] !== x) d.push(x);
let best = 0, l = 0;
for (let r = 0; r < d.length; r++) {
  while ((d[r] - d[l]) - (r - l) > k) l++;
  best = Math.max(best, r - l + 1);
}
process.stdout.write(best + k + "\n");
