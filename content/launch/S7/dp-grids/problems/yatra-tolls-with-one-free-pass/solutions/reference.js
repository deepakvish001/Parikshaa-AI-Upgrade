const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function cheapestWithPass(toll) {
  const m = toll[0].length;
  const keep = new Array(m).fill(1e12);
  const used = new Array(m).fill(1e12);
  for (let r = 0; r < toll.length; r++) {
    for (let c = 0; c < m; c++) {
      let a = keep[c];
      let b = used[c];
      if (c > 0) {
        a = Math.min(a, keep[c - 1]);
        b = Math.min(b, used[c - 1]);
      }
      if (r === 0 && c === 0) a = 0;
      keep[c] = a + toll[r][c];
      used[c] = Math.min(b + toll[r][c], a);
    }
  }
  return used[m - 1];
}

const [n, m] = data;
const toll = [];
for (let i = 0; i < n; i++) toll.push(data.slice(2 + i * m, 2 + (i + 1) * m));
console.log(cheapestWithPass(toll));
