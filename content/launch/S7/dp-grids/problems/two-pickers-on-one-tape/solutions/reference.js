const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// beans[i][j] is the number of beans in row i, column j. Return the best total, or -1.
function bestHarvest(beans, low, high) {
  const m = beans[0].length;
  if (low > m - 1) return -1;
  const none = -1e9;
  const make = () => Array.from({ length: m + 2 }, () => new Array(m + 2).fill(none));
  let best = make();
  let next = make();
  for (let a = 0; a < m; a++)
    for (let b = a + low; b < m && b - a <= high; b++) best[a + 1][b + 1] = beans[0][a] + beans[0][b];
  for (let i = 1; i < beans.length; i++) {
    for (let a = 0; a < m; a++) {
      for (let b = a + low; b < m && b - a <= high; b++) {
        let top = none;
        for (let x = 0; x <= 2; x++)
          for (let y = 0; y <= 2; y++) if (best[a + x][b + y] > top) top = best[a + x][b + y];
        next[a + 1][b + 1] = top + beans[i][a] + beans[i][b];
      }
    }
    [best, next] = [next, best];
  }
  let answer = -1;
  for (let a = 0; a < m; a++)
    for (let b = a + low; b < m && b - a <= high; b++) answer = Math.max(answer, best[a + 1][b + 1]);
  return answer;
}

const n = data[0];
const m = data[1];
const beans = [];
for (let i = 0; i < n; i++) beans.push(data.slice(4 + i * m, 4 + (i + 1) * m));
console.log(bestHarvest(beans, data[2], data[3]));
