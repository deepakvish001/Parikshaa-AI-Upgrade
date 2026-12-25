const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function usableMixes(m, k, a, s) {
  const size = 1 << m;
  const f = [];
  for (let j = 0; j <= k; j++) f.push(new Int32Array(size));
  for (const x of a) f[0][x]++;
  for (let b = 0; b < m; b++)
    for (let low = 0; low < size; low++) {
      if ((low >> b) & 1) continue;
      const high = low | (1 << b);
      for (let j = k; j >= 0; j--) {
        const old = f[j][low];
        if (j) f[j][low] += f[j - 1][high];
        f[j][high] += old;
      }
    }
  return s.map((v) => f.reduce((sum, table) => sum + table[v], 0));
}

const [n, q, m, k] = data;
console.log(usableMixes(m, k, data.slice(4, 4 + n), data.slice(4 + n)).join(" "));
