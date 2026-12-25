const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function mostSacks(r, c, field) {
  const best = new Array(c).fill(0);
  for (let i = 0; i < r; i++) {
    for (let j = 0; j < c; j++) {
      const came = j === 0 ? best[j] : Math.max(best[j], best[j - 1]);
      best[j] = came + field[i][j];
    }
  }
  return best[c - 1];
}

const r = data[0];
const c = data[1];
const field = [];
for (let i = 0; i < r; i++) field.push(data.slice(2 + i * c, 2 + (i + 1) * c));
console.log(mostSacks(r, c, field));
