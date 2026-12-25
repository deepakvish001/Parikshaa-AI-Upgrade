const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function bestSeats(g) {
  const c = g[0].length;
  const masks = [];
  for (let m = 0; m < 1 << c; m++) if (!(m & (m >> 1) & (m >> 2))) masks.push(m);
  let best = masks.map((m) => (m === 0 ? 0 : -1));
  for (const row of g) {
    best = masks.map((m) => {
      let value = 0;
      for (let j = 0; j < c; j++)
        if ((m >> j) & 1) {
          if (row[j] < 0) return -1;
          value += row[j];
        }
      let top = -1;
      for (let k = 0; k < masks.length; k++)
        if (!(masks[k] & (m << 1)) && !(masks[k] & (m >> 1))) top = Math.max(top, best[k]);
      return top + value;
    });
  }
  return Math.max(...best);
}

const r = data[0];
const c = data[1];
const g = [];
for (let i = 0; i < r; i++) g.push(data.slice(2 + i * c, 2 + (i + 1) * c));
console.log(bestSeats(g));
