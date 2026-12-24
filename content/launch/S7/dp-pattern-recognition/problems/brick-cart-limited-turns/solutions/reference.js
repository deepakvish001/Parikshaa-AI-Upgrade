const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function mostBricks(yard, k) {
  const none = -1e9;
  const rows = yard.length, cols = yard[0].length;
  const right = [], down = [];
  for (let i = 0; i < rows; i++) {
    for (let j = 0; j < cols; j++) {
      const here = yard[i][j];
      const newRight = new Array(k + 1).fill(none);
      const newDown = new Array(k + 1).fill(none);
      if (i === 0 && j === 0) {
        newRight[0] = newDown[0] = here;
      } else {
        for (let t = 0; t <= k; t++) {
          if (j) newRight[t] = Math.max(right[j - 1][t], t ? down[j - 1][t - 1] : none) + here;
          if (i) newDown[t] = Math.max(down[j][t], t ? right[j][t - 1] : none) + here;
        }
      }
      right[j] = newRight;
      down[j] = newDown;
    }
  }
  return Math.max(-1, ...right[cols - 1], ...down[cols - 1]);
}

const [r, c, k] = data;
const yard = [];
for (let i = 0; i < r; i++) yard.push(data.slice(3 + i * c, 3 + (i + 1) * c));
console.log(mostBricks(yard, k));
