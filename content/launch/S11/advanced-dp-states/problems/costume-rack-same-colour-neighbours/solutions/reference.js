const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// a[i] costumes of colour i. Return the number of rows with exactly k twin pairs, mod 1000000007.
function countRacks(m, k, a) {
  const mod = 1000000007;
  const mul = (x, y) => ((x * (y >>> 16)) % mod * 65536 + x * (y & 65535)) % mod;
  const n = a.reduce((s, x) => s + x, 0);
  const pick = [[1]];
  for (let i = 1; i <= n + 1; i++) {
    const row = [1];
    for (let j = 1; j < i; j++) row.push((pick[i - 1][j - 1] + pick[i - 1][j]) % mod);
    row.push(1);
    pick.push(row);
  }
  let ways = [1];
  let length = 0;
  for (const c of a) {
    const nxt = new Array(length + c).fill(0);
    const gaps = length + 1;
    for (let s = 0; s < ways.length; s++) {
      if (!ways[s]) continue;
      for (let b = 1; b <= Math.min(c, gaps); b++) {
        const base = mul(ways[s], pick[c - 1][b - 1]);
        for (let j = Math.max(0, b - (gaps - s)); j <= Math.min(b, s); j++) {
          const t = s - j + c - b;
          nxt[t] = (nxt[t] + mul(mul(base, pick[s][j]), pick[gaps - s][b - j])) % mod;
        }
      }
    }
    ways = nxt;
    length += c;
  }
  return k < ways.length ? ways[k] : 0;
}

console.log(countRacks(data[0], data[1], data.slice(2)));
