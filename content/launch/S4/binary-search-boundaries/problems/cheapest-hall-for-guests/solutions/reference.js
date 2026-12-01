const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
let pos = 0;
const n = data[pos++], q = data[pos++];
const halls = [];
for (let i = 0; i < n; i++) {
  halls.push([data[pos], data[pos + 1]]);   // [capacity, rent]
  pos += 2;
}
halls.sort((x, y) => x[0] - y[0] || x[1] - y[1]);   // by capacity
const cap = halls.map((h) => h[0]);
// suf[i] = the smallest rent among the halls i, i + 1, ..., n - 1
const suf = new Array(n);
for (let i = n - 1; i >= 0; i--) {
  suf[i] = i === n - 1 ? halls[i][1] : Math.min(halls[i][1], suf[i + 1]);
}
const out = [];
for (let j = 0; j < q; j++) {
  const g = data[pos++];
  // first true of "cap[i] >= g": the smallest hall that fits g guests
  let lo = 0, hi = n - 1, idx = -1;
  while (lo <= hi) {
    const mid = lo + Math.floor((hi - lo) / 2);
    if (cap[mid] >= g) {
      idx = mid;
      hi = mid - 1;
    } else {
      lo = mid + 1;
    }
  }
  out.push(idx >= 0 ? suf[idx] : -1);
}
process.stdout.write(out.join("\n") + "\n");
