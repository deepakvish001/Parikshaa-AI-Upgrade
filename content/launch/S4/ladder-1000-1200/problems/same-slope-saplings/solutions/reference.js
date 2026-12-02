const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);
const n = Number(data[0]);
// Saplings i < j are on one slope when a[i] - i == a[j] - j. The answer stays under 5 * 10^9,
// well inside the exact range of a JavaScript number (2^53).
const seen = new Map();
let ans = 0;
for (let i = 1; i <= n; i++) {
  const key = Number(data[i]) - i;
  const before = seen.get(key) || 0;
  ans += before;
  seen.set(key, before + 1);
}
process.stdout.write(String(ans) + "\n");
