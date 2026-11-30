// JavaScript has no multiset. This reference keeps 2 monotonic deques of indexes instead (a
// tool from a later chapter): maxQ keeps values in falling order, so its front is the window's
// largest value; minQ keeps them in rising order. Spreads reach 4 * 10^9, far below 2^53.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
const k = Number(data[1]);
const a = new Array(n);
for (let i = 0; i < n; i++) a[i] = Number(data[2 + i]);
const maxQ = new Int32Array(n);
const minQ = new Int32Array(n);
let maxH = 0, maxT = 0, minH = 0, minT = 0;
const out = [];
for (let i = 0; i < n; i++) {
  while (maxT > maxH && a[maxQ[maxT - 1]] <= a[i]) maxT--;
  maxQ[maxT++] = i;
  while (minT > minH && a[minQ[minT - 1]] >= a[i]) minT--;
  minQ[minT++] = i;
  if (maxQ[maxH] <= i - k) maxH++;
  if (minQ[minH] <= i - k) minH++;
  if (i >= k - 1) out.push(a[maxQ[maxH]] - a[minQ[minH]]);
}
process.stdout.write(out.join(" ") + "\n");
