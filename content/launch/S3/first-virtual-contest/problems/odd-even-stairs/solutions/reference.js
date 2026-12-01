// YES iff k <= n <= 3k and n - k is even. All values stay below 2^53, so Number is exact.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const t = Number(data[0]);
const out = [];
for (let tc = 0; tc < t; tc++) {
  const n = Number(data[1 + 2 * tc]);
  const k = Number(data[2 + 2 * tc]);
  const extra = n - k;
  const ok = extra >= 0 && extra % 2 === 0 && extra / 2 <= k;
  out.push(ok ? "YES" : "NO");
}
process.stdout.write(out.join("\n") + "\n");
