const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function fewestReprints(a, b, c) {
  const n = a.length, m = b.length;
  const row = new Array(m + 1).fill(0);
  for (let i = 0; i <= n; i++) {
    for (let j = 0; j <= m; j++) {
      if (i + j === 0) continue;
      const page = c[i + j - 1];
      const fromA = i ? row[j] + (a[i - 1] !== page ? 1 : 0) : 1e9;
      const fromB = j ? row[j - 1] + (b[j - 1] !== page ? 1 : 0) : 1e9;
      row[j] = Math.min(fromA, fromB);
    }
  }
  return row[m];
}

console.log(fewestReprints(data[0], data[1], data[2]));
