const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function bestMatch(d, a, b) {
  const m = b.length;
  const row = new Array(m + 1).fill(0);
  for (const x of a) {
    let diag = 0;
    for (let j = 1; j <= m; j++) {
      const above = row[j];
      let now = Math.max(above, row[j - 1]);
      const g = Math.abs(x - b[j - 1]);
      if (g <= d) now = Math.max(now, diag + d + 1 - g);
      row[j] = now;
      diag = above;
    }
  }
  return row[m];
}

const [n, m, d] = data;
console.log(bestMatch(d, data.slice(3, 3 + n), data.slice(3 + n, 3 + n + m)));
