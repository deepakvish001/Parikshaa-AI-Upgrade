const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);
const n = Number(data[0]);
// bal = (Ramu's kilos) - (Shamu's kilos) over sacks 1..i. It stays under 2 * 10^14 in size, and the
// answer under 2 * 10^10: both exact in a JavaScript number (2^53).
const seen = new Map();
seen.set(0, 1);
let bal = 0;
let ans = 0;
for (let i = 1; i <= n; i++) {
  const x = Number(data[i]);
  bal += i % 2 === 1 ? x : -x;
  const before = seen.get(bal) || 0;
  ans += before;
  seen.set(bal, before + 1);
}
process.stdout.write(String(ans) + "\n");
