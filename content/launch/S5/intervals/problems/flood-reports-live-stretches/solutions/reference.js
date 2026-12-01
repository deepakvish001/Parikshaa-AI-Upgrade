const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// The flooded track is kept as disjoint stretches in two sorted arrays (starts, ends).
// Stretches that touch are always joined, so the ends are sorted too.
// After each report, gives [number of stretches, total flooded length].
function floodReports(ls, rs) {
  const starts = [], ends = [];
  let total = 0;
  const res = [];
  for (let k = 0; k < ls.length; k++) {
    let l = ls[k], r = rs[k];
    let lo = 0, hi = starts.length; // hi = number of stretches with start <= r
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (starts[mid] <= r) lo = mid + 1; else hi = mid;
    }
    hi = lo;
    lo = hi;
    while (lo > 0 && ends[lo - 1] >= l) lo--;
    if (lo < hi) {
      l = Math.min(l, starts[lo]);
      r = Math.max(r, ends[hi - 1]);
      for (let j = lo; j < hi; j++) total -= ends[j] - starts[j];
    }
    starts.splice(lo, hi - lo, l);
    ends.splice(lo, hi - lo, r);
    total += r - l;
    res.push([starts.length, total]);
  }
  return res;
}

const n = Number(data[0]);
const ls = new Array(n), rs = new Array(n);
for (let k = 0; k < n; k++) {
  ls[k] = Number(data[1 + 2 * k]);
  rs[k] = Number(data[2 + 2 * k]);
}
process.stdout.write(floodReports(ls, rs).map((p) => p[0] + " " + p[1]).join("\n") + "\n");
