const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// p[i] is the overlap after letter i (0-indexed). Return the count modulo 1000000007.
function countHeadlines(p, K) {
  const MOD = 1000000007n;
  const n = p.length;
  if (p[0] !== 0) return 0;
  const s = new Int32Array(n);
  for (let i = 1; i < n; i++) {
    if (p[i] > p[i - 1] + 1) return 0;
    s[i] = p[i] ? s[p[i] - 1] : i;
  }
  for (let i = 1, j = 0; i < n; i++) {
    while (j && s[i] !== s[j]) j = p[j - 1];
    if (s[i] === s[j]) j++;
    if (j !== p[i]) return 0;
  }
  let ways = BigInt(K) % MOD;
  const used = new Int32Array(n).fill(1);
  for (let i = 1; i < n; i++) {
    if (p[i - 1]) used[i] = used[p[i - 1]] + (p[p[i - 1]] === 0 ? 1 : 0);
    if (p[i] === 0) ways = (ways * BigInt(Math.max(0, K - used[i]))) % MOD;
  }
  return Number(ways);
}

console.log(countHeadlines(data.slice(2), data[1]));
