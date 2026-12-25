const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function atMost(a, x) {
  let lo = 0, hi = a.length;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (a[mid] <= x) lo = mid + 1;
    else hi = mid;
  }
  return lo;
}

function fewestProtests(score, gain, place, marks, drops) {
  const n = marks.length;
  const top = Float64Array.from(marks).sort();
  const low = Float64Array.from(marks, (m, i) => m - drops[i]).sort();
  for (let k = 0; k <= n; k++) {
    const mine = score + k * gain;
    const level = atMost(top, mine);
    const fixable = atMost(low, mine) - level;
    if (n - level - Math.min(fixable, k) <= place - 1) return k;
  }
  return -1;
}

const [n, score, gain, place] = data;
const marks = [], drops = [];
for (let i = 0; i < n; i++) {
  marks.push(data[4 + 2 * i]);
  drops.push(data[5 + 2 * i]);
}
console.log(fewestProtests(score, gain, place, marks, drops));
