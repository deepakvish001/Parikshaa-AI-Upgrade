const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0).map(Number);

// Quickselect: the k-th smallest (k is 1-based) of a. a is reordered, so pass a copy.
// Each round: random pivot value v, three-way partition of a[lo..hi], keep only the side with index k - 1.
function kthSmallest(a, k) {
  const idx = k - 1;
  let lo = 0, hi = a.length - 1;
  for (;;) {
    const v = a[lo + Math.floor(Math.random() * (hi - lo + 1))];
    let lt = lo, i = lo, gt = hi;
    while (i <= gt) {
      if (a[i] < v) { const t = a[lt]; a[lt] = a[i]; a[i] = t; lt++; i++; }
      else if (a[i] > v) { const t = a[i]; a[i] = a[gt]; a[gt] = t; gt--; }
      else i++;
    }
    if (idx < lt) hi = lt - 1;
    else if (idx <= gt) return v;
    else lo = gt + 1;
  }
}

const n = data[0], q = data[1];
const marks = Int32Array.from(data.slice(2, 2 + n));
const out = [];
for (let j = 0; j < q; j++) {
  const k = data[2 + n + j];
  out.push(String(kthSmallest(marks.slice(), k))); // a fresh copy for every question
}
process.stdout.write(out.join("\n") + "\n");
