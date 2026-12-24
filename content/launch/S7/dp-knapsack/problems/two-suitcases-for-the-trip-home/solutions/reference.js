const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function bestPacking(n, A, C, weight, joy) {
  const best = Array.from({ length: A + 1 }, () => new Array(C + 1).fill(0));
  for (let i = 0; i < n; i++) {
    const w = weight[i], j = joy[i];
    for (let a = A; a >= 0; a--) {
      for (let c = C; c >= 0; c--) {
        if (a >= w) best[a][c] = Math.max(best[a][c], best[a - w][c] + j);
        if (c >= w) best[a][c] = Math.max(best[a][c], best[a][c - w] + j);
      }
    }
  }
  return best[A][C];
}

const n = data[0], A = data[1], C = data[2];
const weight = [], joy = [];
for (let i = 0; i < n; i++) {
  weight.push(data[3 + 2 * i]);
  joy.push(data[4 + 2 * i]);
}
console.log(bestPacking(n, A, C, weight, joy));
