const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
let pos = 0;
const t = Number(data[pos++]);
const out = [];
for (let tc = 0; tc < t; tc++) {
  const n = Number(data[pos++]);
  const s = Number(data[pos++]);
  // Powers are at most 10^9, so a sum of 2 stays far below 2^53: plain numbers are exact.
  const a = new Float64Array(n);
  for (let i = 0; i < n; i++) a[i] = Number(data[pos++]);
  a.sort();
  let lo = 0, hi = n - 1, boats = 0;
  while (lo < hi) {
    // Pair the weakest with the strongest if they reach s; else the weakest stays ashore.
    if (a[lo] + a[hi] >= s) {
      boats++;
      lo++;
      hi--;
    } else {
      lo++;
    }
  }
  out.push(String(boats));
}
process.stdout.write(out.join("\n") + "\n");
