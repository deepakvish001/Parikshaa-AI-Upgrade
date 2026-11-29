// JavaScript has no sorted multiset. Sort the cards once (as numbers); slot s (1..n) holds
// vals[s - 1]. parent[s] points left to a slot that may still be free, so find(s) is the
// rightmost free slot <= s, and 0 means no card is left. Taking slot r sets parent[r] = r - 1.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0];
const m = data[1];
const vals = Int32Array.from(data.slice(2, 2 + n)).sort();
const parent = new Int32Array(n + 1);
for (let s = 0; s <= n; s++) parent[s] = s;
function find(s) {
  while (parent[s] !== s) {
    parent[s] = parent[parent[s]];
    s = parent[s];
  }
  return s;
}
const out = [];
for (let j = 0; j < m; j++) {
  const b = data[2 + n + j];
  let lo = 0;
  let hi = n;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (vals[mid] <= b) lo = mid + 1;
    else hi = mid;
  }
  const r = find(lo);
  if (r === 0) out.push("-1");
  else {
    parent[r] = r - 1;
    out.push(String(vals[r - 1]));
  }
}
process.stdout.write(out.join("\n") + "\n");
