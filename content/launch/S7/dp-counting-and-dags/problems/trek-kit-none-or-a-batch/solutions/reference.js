const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// kind i: weight s[i], take 0 or lo[i]..hi[i] pieces. Return the loads of weight w mod 1000000007.
function countLoads(w, s, lo, hi) {
  const mod = 1000000007;
  let dp = new Array(w + 1).fill(0);
  dp[0] = 1;
  for (let i = 0; i < s.length; i++) {
    const run = dp.slice();
    for (let x = s[i]; x <= w; x++) run[x] = (run[x] + run[x - s[i]]) % mod;
    const near = lo[i] * s[i];
    const far = (hi[i] + 1) * s[i];
    const fresh = dp.slice();
    for (let x = near; x <= w; x++) {
      const block = run[x - near] - (x >= far ? run[x - far] : 0);
      fresh[x] = (((fresh[x] + block) % mod) + mod) % mod;
    }
    dp = fresh;
  }
  return dp[w];
}

const [n, w] = data;
const s = [];
const lo = [];
const hi = [];
for (let i = 0; i < n; i++) {
  s.push(data[2 + 3 * i]);
  lo.push(data[3 + 3 * i]);
  hi.push(data[4 + 3 * i]);
}
console.log(countLoads(w, s, lo, hi));
