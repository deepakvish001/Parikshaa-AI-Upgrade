const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);
const n = Number(data[0]);
// cnt[v] = innings with exactly v runs; every score above n goes to cnt[n].
const cnt = new Int32Array(n + 1);
for (let i = 1; i <= n; i++) cnt[Math.min(Number(data[i]), n)]++;
let atleast = 0;
let ans = 0;
// Walk h down from n. atleast = how many scores are >= h.
for (let h = n; h >= 1; h--) {
  atleast += cnt[h];
  if (atleast >= h) {
    ans = h;
    break;
  }
}
process.stdout.write(ans + "\n");
