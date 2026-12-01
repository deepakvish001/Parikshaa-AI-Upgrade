const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);
const n = Number(data[0]), k = Number(data[1]);
const p = new Array(n);
let longest = 0, total = 0;
for (let i = 0; i < n; i++) {
  p[i] = Number(data[2 + i]);
  if (p[i] > longest) longest = p[i];
  total += p[i];
}
// Sums stay below 10^14 + 10^9, exact in a JavaScript number (2^53).
// Fewest readers needed if nobody may read more than x pages; stop once more than k are needed.
function blocksAt(x) {
  let blocks = 1, cur = 0;
  for (let i = 0; i < n; i++) {
    if (cur + p[i] > x) {
      blocks++;
      if (blocks > k) return blocks;
      cur = p[i];
    } else {
      cur += p[i];
    }
  }
  return blocks;
}
// Decision: at most k blocks of at most x pages? If x works, x + 1 works. lo = max(p), hi = sum(p).
let lo = longest, hi = total, ans = total;
while (lo <= hi) {
  const mid = lo + Math.floor((hi - lo) / 2);
  if (blocksAt(mid) <= k) {
    ans = mid;
    hi = mid - 1;
  } else {
    lo = mid + 1;
  }
}
// The split: as many chapters as fit, leaving at least 1 chapter for every reader still to come.
const starts = new Array(k);
let pos = 0;
for (let j = 0; j < k; j++) {
  const start = pos;
  let cur = 0;
  while (pos < n && cur + p[pos] <= ans && n - (pos + 1) >= k - 1 - j) {
    cur += p[pos];
    pos++;
  }
  starts[j] = start + 1;
}
process.stdout.write(ans + "\n" + starts.join(" ") + "\n");
