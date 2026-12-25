const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const MOD = 1000000007;

// k has m entries, c has n entries.
function countChoices(n, m, r, k, c) {
  const times = (a, b) => ((((a * (b >>> 16)) % MOD) * 65536) + a * (b & 65535)) % MOD;
  const choose = [];
  for (let i = 0; i <= n; i++) {
    choose.push(new Array(i + 1).fill(1));
    for (let j = 1; j < i; j++) choose[i][j] = (choose[i - 1][j - 1] + choose[i - 1][j]) % MOD;
  }
  const know = k.map((_, v) => c.filter((x) => x > v).length);
  const atMost = (limit) => {
    if (limit < 0) return 0;
    let ways = new Array(n + 1).fill(0);
    ways[0] = 1;
    let room = limit;
    for (let v = m - 1; v >= 0; v--) {
      room += k[v];
      const after = new Array(n + 1).fill(0);
      const top = Math.min(room, know[v]);
      for (let j = 0; j <= top; j++) {
        if (ways[j] === 0) continue;
        const row = choose[know[v] - j];
        for (let x = 0; j + x <= top; x++) after[j + x] = (after[j + x] + times(ways[j], row[x])) % MOD;
      }
      ways = after;
    }
    return ways[n];
  };
  return (atMost(r) - atMost(r - 1) + MOD) % MOD;
}

const [n, m, r] = data;
console.log(String(countChoices(n, m, r, data.slice(3, 3 + m), data.slice(3 + m, 3 + m + n))));
