const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function cheapestBoard(K, a, b) {
  const m = b.length;
  const row = new Int32Array(m + 1);
  for (let j = 0; j <= m; j++) row[j] = j * K;
  for (let i = 1; i <= a.length; i++) {
    let diag = row[0];
    row[0] = i * K;
    for (let j = 0; j < m; j++) {
      const up = row[j + 1];
      const d = Math.abs(a.charCodeAt(i - 1) - b.charCodeAt(j));
      row[j + 1] = Math.min(diag + Math.min(d, 26 - d), Math.min(up, row[j]) + K);
      diag = up;
    }
  }
  return row[m];
}

console.log(cheapestBoard(Number(data[0]), data[1], data[2]));
