const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function bestTotal(a, b) {
  const n = a.length;
  const m = b.length;
  let above = new Array(m).fill(0);
  let row = new Array(m).fill(0);
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < m; j++) {
      let value = a[i] * b[j];
      if (i && j && above[j - 1] > 0) value += above[j - 1];
      if (i && above[j] > value) value = above[j];
      if (j && row[j - 1] > value) value = row[j - 1];
      row[j] = value;
    }
    [above, row] = [row, above];
  }
  return above[m - 1];
}

const n = data[0];
const m = data[1];
console.log(String(bestTotal(data.slice(2, 2 + n), data.slice(2 + n, 2 + n + m))));
