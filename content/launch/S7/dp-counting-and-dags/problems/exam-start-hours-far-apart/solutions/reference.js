const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// paper i may start from lo[i] to hi[i]; neighbours differ by at least g. Return the count mod 1000000007.
function countTimetables(h, g, lo, hi) {
  const mod = 1000000007;
  let prev = new Array(h + 1).fill(0);
  const pre = new Array(h + 1).fill(0);
  for (let x = lo[0]; x <= hi[0]; x++) prev[x] = 1;
  for (let i = 1; i < lo.length; i++) {
    for (let x = 1; x <= h; x++) pre[x] = (pre[x - 1] + prev[x]) % mod;
    const cur = new Array(h + 1).fill(0);
    for (let x = lo[i]; x <= hi[i]; x++) {
      let near = 0;
      if (g > 0) near = pre[Math.min(h, x + g - 1)] - pre[Math.max(0, x - g)];
      cur[x] = (((pre[h] - near) % mod) + mod) % mod;
    }
    prev = cur;
  }
  let total = 0;
  for (const v of prev) total = (total + v) % mod;
  return total;
}

const [n, h, g] = data;
const lo = [];
const hi = [];
for (let i = 0; i < n; i++) {
  lo.push(data[3 + 2 * i]);
  hi.push(data[4 + 2 * i]);
}
console.log(countTimetables(h, g, lo, hi));
