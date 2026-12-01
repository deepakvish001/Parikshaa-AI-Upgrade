// JavaScript has no TreeMap. A Map adds up the lines of each minute, then the minutes are
// sorted as numbers (not as strings) and a binary search finds the last minute <= x. The level
// is at most 4 * 10^10, far below 2^53, so plain numbers stay exact.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0];
const q = data[1];
const change = new Map();
for (let i = 0; i < n; i++) {
  const t = data[2 + 2 * i];
  change.set(t, (change.get(t) || 0) + data[3 + 2 * i]);
}
const times = [...change.keys()].sort((a, b) => a - b);
const level = new Array(times.length);
let cur = 0;
let best = -1;
let bestT = 0;
for (let i = 0; i < times.length; i++) {
  cur += change.get(times[i]);
  level[i] = cur;
  if (cur > best) {
    best = cur;
    bestT = times[i];
  }
}
const out = [best + " " + bestT];
for (let j = 0; j < q; j++) {
  const x = data[2 + 2 * n + j];
  let lo = 0;
  let hi = times.length;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (times[mid] <= x) lo = mid + 1;
    else hi = mid;
  }
  out.push(String(lo > 0 ? level[lo - 1] : 0));
}
process.stdout.write(out.join("\n") + "\n");
