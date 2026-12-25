const data = require("fs").readFileSync(0, "utf8").trim();

// expr is like "T|F&T". Return the number of bracketings that give T, mod 1000000007.
function yesWays(expr) {
  const mod = 1000000007;
  const n = (expr.length + 1) / 2;
  // (x * y) % mod without losing digits
  const mul = (x, y) => ((((x * (y >>> 16)) % mod) * 65536) + x * (y & 65535)) % mod;
  const yes = Array.from({ length: n }, () => new Array(n).fill(0));
  const no = Array.from({ length: n }, () => new Array(n).fill(0));
  for (let i = 0; i < n; i++) {
    yes[i][i] = expr[2 * i] === "T" ? 1 : 0;
    no[i][i] = 1 - yes[i][i];
  }
  for (let len = 2; len <= n; len++) {
    for (let i = 0; i + len <= n; i++) {
      const j = i + len - 1;
      let totalYes = 0, totalNo = 0;
      for (let k = i; k < j; k++) {
        const a = yes[i][k], b = no[i][k];
        const c = yes[k + 1][j], d = no[k + 1][j];
        const every = mul((a + b) % mod, (c + d) % mod);
        const rule = expr[2 * k + 1];
        let good;
        if (rule === "&") good = mul(a, c);
        else if (rule === "|") good = (every - mul(b, d) + mod) % mod;
        else good = (mul(a, d) + mul(b, c)) % mod;
        totalYes = (totalYes + good) % mod;
        totalNo = (totalNo + every - good + mod) % mod;
      }
      yes[i][j] = totalYes;
      no[i][j] = totalNo;
    }
  }
  return yes[0][n - 1];
}

console.log(yesWays(data));
