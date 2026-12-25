const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// board holds the rows. Return the fewest moves from S to T, or -1.
function fewestMoves(board) {
  const r = board.length;
  const c = board[0].length;
  const grid = board.join("");
  const steps = [
    [[1, 0], [-1, 0], [0, 1], [0, -1]],
    [[1, 1], [1, -1], [-1, 1], [-1, -1]],
    [[2, 1], [2, -1], [-2, 1], [-2, -1], [1, 2], [1, -2], [-1, 2], [-1, -2]],
  ];
  const d = new Int32Array(3 * r * c).fill(-1);
  const start = 3 * grid.indexOf("S");
  d[start] = 0;
  const queue = [start];
  for (let head = 0; head < queue.length; head++) {
    const state = queue[head];
    const cell = Math.floor(state / 3);
    const style = state % 3;
    if (grid[cell] === "T") return d[state];
    for (const [a, b] of steps[style]) {
      const x = Math.floor(cell / c) + a;
      const y = (cell % c) + b;
      if (x < 0 || x >= r || y < 0 || y >= c || grid[x * c + y] === "#") continue;
      const found = "WDH".indexOf(grid[x * c + y]);
      const next = 3 * (x * c + y) + (found >= 0 ? found : style);
      if (d[next] < 0) {
        d[next] = d[state] + 1;
        queue.push(next);
      }
    }
  }
  return -1;
}

const rows = Number(data[0]);
console.log(fewestMoves(data.slice(2, 2 + rows)));
