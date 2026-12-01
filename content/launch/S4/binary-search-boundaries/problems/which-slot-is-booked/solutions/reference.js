const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
let pos = 0;
const n = data[pos++], q = data[pos++];
const s = new Array(n), d = new Array(n);   // booking i holds minutes s[i] .. s[i] + d[i] - 1
for (let i = 0; i < n; i++) {
  s[i] = data[pos++];
  d[i] = data[pos++];
}
const out = [];
for (let j = 0; j < q; j++) {
  const t = data[pos++];
  // last true of "s[i] <= t": the last booking that has started by minute t
  let lo = 0, hi = n - 1, idx = -1;
  while (lo <= hi) {
    const mid = lo + Math.floor((hi - lo) / 2);
    if (s[mid] <= t) {
      idx = mid;
      lo = mid + 1;
    } else {
      hi = mid - 1;
    }
  }
  out.push(idx >= 0 && t < s[idx] + d[idx] ? idx + 1 : 0);
}
process.stdout.write(out.join("\n") + "\n");
