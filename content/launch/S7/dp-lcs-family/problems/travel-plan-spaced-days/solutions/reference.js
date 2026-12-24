const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function tripWays(s, t, lo, hi) {
  const mod = 1000000007;
  const n = s.length;
  let ways = Array.from(s, (c) => (c === t[0] ? 1 : 0));
  const total = new Array(n + 1).fill(0);
  for (let k = 1; k < t.length; k++) {
    for (let i = 0; i < n; i++) total[i + 1] = total[i] + ways[i];
    ways = new Array(n).fill(0);
    for (let i = lo; i < n; i++) {
      if (s[i] === t[k]) ways[i] = (total[i - lo + 1] - total[i > hi ? i - hi : 0]) % mod;
    }
  }
  return ways.reduce((sum, w) => (sum + w) % mod, 0);
}

console.log(tripWays(data[2], data[3], Number(data[0]), Number(data[1])));
