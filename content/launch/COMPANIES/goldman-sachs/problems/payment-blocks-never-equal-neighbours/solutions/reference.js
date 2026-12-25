function countPlans(n, k, lo, hi) {
  const mod = 1000000007;
  const ways = [];
  for (let i = 0; i <= n; i++) ways.push(new Int32Array(n + 1));
  const total = new Int32Array(n + 1);
  for (let i = 1; i <= n; i++) {
    for (let len = lo; len <= hi && len <= i; len++) {
      let now = k;
      if (len < i) {
        const before = (total[i - len] - ways[i - len][len] + mod) % mod;
        now = (before * (k - 1)) % mod;
      }
      ways[i][len] = now;
      total[i] = (total[i] + now) % mod;
    }
  }
  return total[n];
}

const words = require("fs").readFileSync(0, "utf8").trim().split(/\s+/).map(Number);
console.log(countPlans(words[0], words[1], words[2], words[3]));
