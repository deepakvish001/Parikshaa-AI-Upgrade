const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function fewestStrikes(a, b) {
  const m = b.length;
  const row = new Int32Array(m + 1);
  for (const c of a) {
    let diag = 0;
    for (let j = 0; j < m; j++) {
      const up = row[j + 1];
      row[j + 1] = c === b[j] ? diag + 1 : Math.max(up, row[j]);
      diag = up;
    }
  }
  return a.length + m - 2 * row[m];
}

console.log(fewestStrikes(data[0], data[1]));
