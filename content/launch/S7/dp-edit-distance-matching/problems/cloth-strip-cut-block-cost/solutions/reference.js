const words = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function cheapestRemake(a, b, c, o, e) {
  const m = b.length;
  const row = [0];
  for (let j = 1; j <= m; j++) row.push(o + j * e);
  const cut = new Array(m + 1).fill(Infinity);
  for (let i = 1; i <= a.length; i++) {
    let diag = row[0], stitch = Infinity;
    row[0] = o + i * e;
    for (let j = 1; j <= m; j++) {
      cut[j] = Math.min(cut[j] + e, row[j] + o + e);
      stitch = Math.min(stitch + e, row[j - 1] + o + e);
      const best = Math.min(diag + (a[i - 1] === b[j - 1] ? 0 : c), cut[j], stitch);
      diag = row[j];
      row[j] = best;
    }
  }
  return row[m];
}

console.log(String(cheapestRemake(words[0], words[1], Number(words[2]), Number(words[3]), Number(words[4]))));
