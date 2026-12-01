const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0).map(Number);

// Quickselect for the lower median (0-based index (n - 1) / 2 after sorting): random pivot value,
// three-way partition of a[lo..hi], keep only the side that holds the index. a is reordered.
function lowerMedian(a) {
  const idx = Math.floor((a.length - 1) / 2);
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

// Students whose height differs from m by at most d (both ends included).
function countWithin(a, m, d) {
  let near = 0;
  for (const h of a) if (Math.abs(h - m) <= d) near++;
  return near;
}

let pos = 0;
const t = data[pos++];
const out = [];
for (let c = 0; c < t; c++) {
  const n = data[pos++], d = data[pos++];
  const heights = Int32Array.from(data.slice(pos, pos + n));
  pos += n;
  const m = lowerMedian(heights);
  out.push(m + " " + countWithin(heights, m, d));
}
process.stdout.write(out.join("\n") + "\n");
