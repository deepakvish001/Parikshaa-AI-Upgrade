const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
let pos = 0;
const m = data[pos++], q = data[pos++];
const days = new Float64Array(4 * m);   // every review day, 4 per mistake
for (let i = 0; i < m; i++) {
  const d = data[pos++];
  days[4 * i] = d + 1; days[4 * i + 1] = d + 3; days[4 * i + 2] = d + 7; days[4 * i + 3] = d + 21;
}
days.sort();   // a typed array sorts by number
const total = days.length;
const out = [];
for (let k = 0; k < q; k++) {
  const l = data[pos++], r = data[pos++];
  let lo = 0, hi = total - 1, first = total;   // first index with days[i] >= l
  while (lo <= hi) {
    const mid = lo + ((hi - lo) >> 1);
    if (days[mid] >= l) { first = mid; hi = mid - 1; } else lo = mid + 1;
  }
  let last = -1;   // last index with days[i] <= r
  lo = 0; hi = total - 1;
  while (lo <= hi) {
    const mid = lo + ((hi - lo) >> 1);
    if (days[mid] <= r) { last = mid; lo = mid + 1; } else hi = mid - 1;
  }
  out.push(last - first + 1);
}
process.stdout.write(out.join("\n") + "\n");
