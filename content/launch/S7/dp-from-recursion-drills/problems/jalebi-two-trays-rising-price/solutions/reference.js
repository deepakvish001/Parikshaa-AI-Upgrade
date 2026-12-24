const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function bestEarning(a, b) {
  const row = new Array(b.length + 1).fill(0);
  for (let i = 0; i <= a.length; i++) {
    for (let j = 0; j <= b.length; j++) {
      let best = 0;
      if (i > 0) best = row[j] + (i + j) * a[i - 1];
      if (j > 0) best = Math.max(best, row[j - 1] + (i + j) * b[j - 1]);
      row[j] = best;
    }
  }
  return row[b.length];
}

const n = data[0];
console.log(bestEarning(data.slice(2, 2 + n), data.slice(2 + n)));
