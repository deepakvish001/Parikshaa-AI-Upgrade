const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Three-way split of a[lo..hi] around v. Afterwards a[lo..lt-1] < v, a[lt..gt] == v,
// a[gt+1..hi] > v. Returns [lt, gt].
function partition3(a, lo, hi, v) {
  let lt = lo, i = lo, gt = hi;
  while (i <= gt) {
    if (a[i] < v) {
      const x = a[lt]; a[lt] = a[i]; a[i] = x;
      lt++; i++;
    } else if (a[i] > v) {
      const x = a[gt]; a[gt] = a[i]; a[i] = x;
      gt--;
    } else {
      i++;
    }
  }
  return [lt, gt];
}

// Sort a[lo..hi]: random pivot, three-way split, smaller block by recursion, bigger by the loop.
function quickSort3(a, lo, hi) {
  while (lo < hi) {
    const v = a[lo + Math.floor(Math.random() * (hi - lo + 1))];
    const [lt, gt] = partition3(a, lo, hi, v);
    if (lt - lo < hi - gt) {
      quickSort3(a, lo, lt - 1);
      lo = gt + 1;
    } else {
      quickSort3(a, gt + 1, hi);
      hi = lt - 1;
    }
  }
}

const n = Number(data[0]);
const a = new Array(n);
for (let i = 0; i < n; i++) a[i] = Number(data[1 + i]);
quickSort3(a, 0, n - 1);
process.stdout.write(a.join(" ") + "\n");
