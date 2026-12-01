const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Three-way split of a[lo..hi] around v. Afterwards a[lo..lt-1] < v, a[lt..gt] == v,
// a[gt+1..hi] > v. Returns [lt, gt].
function partition3(a, lo, hi, v) {
  // TODO: your code here
  return [lo, hi];
}

// Sort a[lo..hi]: random pivot, three-way split, recurse into the smaller block.
function quickSort3(a, lo, hi) {
  // TODO: your code here
}

// read the input, solve, print
