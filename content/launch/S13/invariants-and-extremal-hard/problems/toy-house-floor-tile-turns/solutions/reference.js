const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// now and want are arrays of R strings, w has R-1 rows of C-1 costs. Return the smallest cost.
function cheapestTurns(R, C, now, want, w) {
  let total = 0;
  for (let i = 0; i + 1 < R; i++) {
    let gap = 0, sign = 1;
    for (let j = 0; j + 1 < C; j++) {
      gap += sign * ((now[i][j] === "U") - (want[i][j] === "U"));
      sign = -sign;
      total += w[i][j] * Math.abs(gap);
    }
  }
  return total;
}

const R = Number(data[0]), C = Number(data[1]);
const cost = data.slice(2 + 2 * R).map(Number);
const w = [];
for (let i = 0; i + 1 < R; i++) w.push(cost.slice(i * (C - 1), (i + 1) * (C - 1)));
console.log(cheapestTurns(R, C, data.slice(2, 2 + R), data.slice(2 + R, 2 + 2 * R), w));
