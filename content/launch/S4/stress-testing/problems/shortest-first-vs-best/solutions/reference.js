const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
let pos = 0;
const n = data[pos++];
const slots = [];
for (let i = 0; i < n; i++) slots.push([data[pos++], data[pos++]]);

// Raju's rule: the shortest slot first (ties: the earlier start), taken if it is still free.
// starts / ends hold the taken slots sorted by start; they never overlap each other.
const order = slots.slice().sort((a, b) => (a[1] - a[0]) - (b[1] - b[0]) || a[0] - b[0]);
const starts = [], ends = [];
let g = 0;
for (const [l, r] of order) {
  let lo = 0, hi = starts.length;   // k = the number of taken slots that start before r
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (starts[mid] < r) lo = mid + 1; else hi = mid;
  }
  const k = lo;
  if (k > 0 && ends[k - 1] > l) continue;
  starts.splice(k, 0, l);
  ends.splice(k, 0, r);
  g++;
}

// The true maximum: by end time, take every slot that starts at or after the last end.
slots.sort((a, b) => a[1] - b[1]);
let best = 0, last = 0;
for (const [l, r] of slots) {
  if (l >= last) {
    best++;
    last = r;
  }
}
process.stdout.write(`${g} ${best}\n${g === best ? "YES" : "NO"}\n`);
