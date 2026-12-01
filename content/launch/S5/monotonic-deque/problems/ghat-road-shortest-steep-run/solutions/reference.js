const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((t) => t.length > 0).map(Number);

// The shortest run l..r with max(h[l..r]) - min(h[l..r]) >= d, or -1.
// Two pointers with two Int32Array deques (head and tail): hi keeps indices with falling heights
// (front = highest), lo keeps indices with rising heights (front = lowest).
function shortestSteep(h, d) {
  const n = h.length;
  const hi = new Int32Array(n);
  const lo = new Int32Array(n);
  let hh = 0;
  let ht = 0;
  let lh = 0;
  let lt = 0;
  let best = -1;
  let l = 0;
  for (let r = 0; r < n; r++) {
    while (ht > hh && h[hi[ht - 1]] <= h[r]) ht--;
    hi[ht++] = r;
    while (lt > lh && h[lo[lt - 1]] >= h[r]) lt--;
    lo[lt++] = r;
    while (l <= r && h[hi[hh]] - h[lo[lh]] >= d) {
      if (best === -1 || r - l + 1 < best) best = r - l + 1;
      if (hi[hh] === l) hh++;
      if (lo[lh] === l) lh++;
      l++;
    }
  }
  return best;
}

const n = data[0];
const d = data[1];
console.log(String(shortestSteep(data.slice(2, 2 + n), d)));
