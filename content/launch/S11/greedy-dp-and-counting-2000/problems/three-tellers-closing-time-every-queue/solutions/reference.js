const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function totalClosing(n, m) {
  const mod = 1000000007;
  const mul = (a, b) => ((a * (b >>> 16)) % mod * 65536 + a * (b & 65535)) % mod;
  const table = () => Array.from({ length: m + 1 }, () => new Array(m + 1).fill(0));
  let ways = table(), next = table();
  const pre = table();
  ways[0][0] = 1;
  let total = 0;
  for (let step = 0; step < n; step++) {
    let gain = 0;
    for (let e = 0; e <= m; e++) {
      let run = 0;
      for (let a = 0; a + e <= m; a++) {
        const passed = (a * (a + 1)) / 2 + a * (m - a);
        gain = (gain + mul(ways[e][a], passed)) % mod;
        run = (run + ways[e][a]) % mod;
        pre[e][a] = run;
      }
    }
    total = (mul(total, m) + gain) % mod;
    for (let e = 0; e <= m; e++) {
      for (let p = 0; p + e <= m; p++) {
        let v = pre[e][m - e] - pre[e][p] + mod;
        if (p >= 1) v += pre[p + e][m - p - e];
        if (e >= 1) v += pre[p][m - p - e];
        next[e][p] = v % mod;
      }
    }
    [ways, next] = [next, ways];
  }
  for (let e = 0; e <= m; e++)
    for (let a = 0; a + e <= m; a++) total = (total + mul(ways[e][a], a + e)) % mod;
  return total;
}

console.log(String(totalClosing(data[0], data[1])));
