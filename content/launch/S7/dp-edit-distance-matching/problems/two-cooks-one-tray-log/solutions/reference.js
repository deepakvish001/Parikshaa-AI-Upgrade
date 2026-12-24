const words = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function fewestWrong(a, b, c) {
  const m = b.length;
  const row = new Int32Array(m + 1);
  for (let j = 1; j <= m; j++) row[j] = row[j - 1] + (b[j - 1] !== c[j - 1] ? 1 : 0);
  for (let i = 1; i <= a.length; i++) {
    row[0] += a[i - 1] !== c[i - 1] ? 1 : 0;
    for (let j = 1; j <= m; j++) {
      const z = c[i + j - 1];
      row[j] = Math.min(row[j] + (a[i - 1] !== z ? 1 : 0), row[j - 1] + (b[j - 1] !== z ? 1 : 0));
    }
  }
  return row[m];
}

console.log(fewestWrong(words[0], words[1], words[2]));
