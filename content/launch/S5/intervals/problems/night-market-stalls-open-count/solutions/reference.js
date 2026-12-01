const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// How many values in the sorted array arr are <= x.
function countAtMost(arr, x) {
  let lo = 0, hi = arr.length;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (arr[mid] <= x) lo = mid + 1; else hi = mid;
  }
  return lo;
}

// A stall [l, r) is open at moment p exactly when l <= p < r.
// open(p) = #(l <= p) - #(r <= p): every stall that has closed by p also opened by p.
function stallsOpen(ls, rs, moments) {
  const starts = Int32Array.from(ls).sort();
  const ends = Int32Array.from(rs).sort();
  return moments.map((p) => countAtMost(starts, p) - countAtMost(ends, p));
}

let pos = 0;
const n = Number(data[pos++]), q = Number(data[pos++]);
const ls = new Array(n), rs = new Array(n);
for (let k = 0; k < n; k++) {
  ls[k] = Number(data[pos++]);
  rs[k] = Number(data[pos++]);
}
const moments = [];
for (let k = 0; k < q; k++) moments.push(Number(data[pos++]));
process.stdout.write(stallsOpen(ls, rs, moments).join("\n") + "\n");
