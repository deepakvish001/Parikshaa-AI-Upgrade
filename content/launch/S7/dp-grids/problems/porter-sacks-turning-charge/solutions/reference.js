const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// crowd[i][j] is the square in row i, column j. Return the smallest total cost.
function cheapestCarry(crowd, turn) {
  const m = crowd[0].length;
  const big = 1e12;
  const down = new Array(m).fill(big);
  const right = new Array(m).fill(big);
  for (let i = 0; i < crowd.length; i++) {
    for (let j = 0; j < m; j++) {
      let newDown = Math.min(down[j], right[j] + turn);
      let newRight = j > 0 ? Math.min(right[j - 1], down[j - 1] + turn) : big;
      if (i === 0 && j === 0) newDown = newRight = 0;
      down[j] = newDown + crowd[i][j];
      right[j] = newRight + crowd[i][j];
    }
  }
  return Math.min(down[m - 1], right[m - 1]);
}

const n = data[0];
const m = data[1];
const crowd = [];
for (let i = 0; i < n; i++) crowd.push(data.slice(3 + i * m, 3 + (i + 1) * m));
console.log(String(cheapestCarry(crowd, data[2])));
