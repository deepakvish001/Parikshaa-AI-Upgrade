const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function upto(n, k) {
  if (n === 0n) return 0n;
  const s = String(n);
  const first = Number(s[0]);
  const fresh = () => Array.from({ length: k }, () => new Array(10).fill(0n));
  let dp = fresh();
  for (let d = 1; d < first; d++) dp[d % k][d] += 1n;
  let tight = true, rest = first % k, last = first;
  for (let i = 1; i < s.length; i++) {
    const limit = Number(s[i]);
    const nw = fresh();
    for (let r = 0; r < k; r++)
      for (let a = 0; a < 10; a++) {
        if (dp[r][a] === 0n) continue;
        for (let d = 0; d < 10; d++) if (d !== a) nw[(r + d) % k][d] += dp[r][a];
      }
    for (let d = 1; d < 10; d++) nw[d % k][d] += 1n;
    if (tight) {
      for (let d = 0; d < limit; d++) if (d !== last) nw[(rest + d) % k][d] += 1n;
      tight = limit !== last;
      rest = (rest + limit) % k;
      last = limit;
    }
    dp = nw;
  }
  return dp[0].reduce((a, b) => a + b, tight && rest === 0 ? 1n : 0n);
}

function luckyBills(lo, hi, k) {
  return upto(hi, k) - upto(lo - 1n, k);
}

console.log(String(luckyBills(BigInt(data[0]), BigInt(data[1]), Number(data[2]))));
