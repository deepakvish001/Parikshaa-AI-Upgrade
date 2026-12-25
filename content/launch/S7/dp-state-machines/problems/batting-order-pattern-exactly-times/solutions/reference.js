const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function countOrders(n, k, p) {
  const MOD = 1000000007;
  const m = p.length;
  const step = [];
  for (let s = 0; s < m; s++) {
    step.push(
      ["L", "R"].map((c) => {
        const t = p.slice(0, s) + c;
        let len = Math.min(t.length, m - 1);
        while (!p.startsWith(t.slice(t.length - len))) len--;
        return [len, t === p ? 1 : 0];
      }),
    );
  }
  let dp = Array.from({ length: m }, () => new Array(k + 1).fill(0));
  dp[0][0] = 1;
  for (let position = 0; position < n; position++) {
    const next = Array.from({ length: m }, () => new Array(k + 1).fill(0));
    for (let s = 0; s < m; s++) {
      for (const [target, found] of step[s]) {
        for (let c = found; c <= k; c++) next[target][c] = (next[target][c] + dp[s][c - found]) % MOD;
      }
    }
    dp = next;
  }
  return dp.reduce((total, row) => (total + row[k]) % MOD, 0);
}

console.log(countOrders(Number(data[0]), Number(data[1]), data[2]));
