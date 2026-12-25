const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// h: the panel heights. Return the number of good orders modulo 998244353.
function countRows(n, K, h) {
  const M = 998244353;
  const a = [...h].sort((p, q) => q - p);
  const top = a.reduce((p, q) => p + q, 0);
  let ways = Array.from({ length: n + 2 }, () => new Float64Array(top + 1));
  ways[0][0] = 1;
  for (let i = 0; i < n; i++) {
    const x = a[i];
    const fresh = Array.from({ length: n + 2 }, () => new Float64Array(top + 1));
    for (let j = 0; j <= Math.min(i, n - i + 1); j++)
      for (let s = 0; s <= top; s++) {
        const v = ways[j][s];
        if (!v) continue;
        fresh[j + 1][s] = (fresh[j + 1][s] + v * (j + 1)) % M;
        if (j >= 1 && s + x <= top) fresh[j][s + x] = (fresh[j][s + x] + v * 2 * j) % M;
        if (j >= 2 && s + 2 * x <= top) fresh[j - 1][s + 2 * x] = (fresh[j - 1][s + 2 * x] + v * (j - 1)) % M;
      }
    ways = fresh;
  }
  let answer = 0;
  for (let s = K; s <= top; s++) answer = (answer + ways[1][s]) % M;
  return answer;
}

console.log(countRows(data[0], data[1], data.slice(2)));
