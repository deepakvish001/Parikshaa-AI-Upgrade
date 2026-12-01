const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);
const n = Number(data[0]);
const m = 2 * n;
// A Float64Array sorts as numbers (not as text), and totals up to 4 * 10^9 are exact.
const w = new Float64Array(m);
for (let i = 0; i < m; i++) w[i] = Number(data[1 + i]);
// Once sorted, the lightest parcel must share a cart with the heaviest one.
w.sort();
const target = w[0] + w[m - 1];
let ok = true;
for (let i = 0; i < n; i++) {
  if (w[i] + w[m - 1 - i] !== target) {
    ok = false;
    break;
  }
}
process.stdout.write(ok ? "YES " + target + "\n" : "NO\n");
