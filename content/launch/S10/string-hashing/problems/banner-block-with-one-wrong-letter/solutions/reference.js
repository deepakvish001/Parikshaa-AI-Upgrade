const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const MOD = (1n << 61n) - 1n;

function smallestBlocks(s, orders) {
  const h = [0n];
  const pw = [1n];
  for (let i = 0; i < s.length; i++) {
    h.push((h[i] * 131542391n + BigInt(s.charCodeAt(i))) % MOD);
    pw.push((pw[i] * 131542391n) % MOD);
  }
  const same = (a, b, k) => (h[a + k] - h[b + k] - (h[a] - h[b]) * pw[k]) % MOD === 0n;
  const fits = (lo, m, d) => {
    const rest = m - d;
    if (same(lo, lo + d, rest)) return true;
    let a = 0;
    let b = rest;
    while (a < b) {
      const mid = (a + b + 1) >> 1;
      if (same(lo, lo + d, mid)) a = mid;
      else b = mid - 1;
    }
    for (const p of [a, a + d]) {
      if (p >= m) continue;
      if (p >= d && p + d < m && s[lo + p - d] !== s[lo + p + d]) continue;
      const parts = [[0, Math.min(p - d, rest)], [Math.max(p - d + 1, 0), Math.min(p, rest)], [p + 1, rest]];
      if (parts.every(([x, y]) => y <= x || same(lo + x, lo + x + d, y - x))) return true;
    }
    return false;
  };
  return orders.map(([l, r]) => {
    const m = r - l + 1;
    const low = [];
    const high = [];
    for (let d = 1; d * d <= m; d++) {
      if (m % d !== 0) continue;
      low.push(d);
      if (d * d !== m) high.push(m / d);
    }
    return low.concat(high.reverse()).find((d) => d === m || fits(l - 1, m, d));
  });
}

const orders = [];
for (let i = 0; i < Number(data[1]); i++) orders.push([Number(data[3 + 2 * i]), Number(data[4 + 2 * i])]);
console.log(smallestBlocks(data[2], orders).join("\n"));
