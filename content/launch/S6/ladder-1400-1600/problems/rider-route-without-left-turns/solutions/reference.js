const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function fewestMoves(grid) {
  const r = grid.length, c = grid[0].length;
  const flat = grid.join("");
  const dr = [-1, 0, 1, 0], dc = [0, 1, 0, -1];
  const moves = new Int32Array(4 * r * c).fill(-1);
  const queue = [];
  const go = (cell, d, made) => {
    const a = Math.floor(cell / c) + dr[d], b = (cell % c) + dc[d];
    if (a < 0 || b < 0 || a >= r || b >= c || flat[a * c + b] === "#") return;
    const key = (a * c + b) * 4 + d;
    if (moves[key] >= 0) return;
    moves[key] = made;
    queue.push(key);
  };
  const start = flat.indexOf("S");
  for (let d = 0; d < 4; d++) go(start, d, 1);
  for (let i = 0; i < queue.length; i++) {
    const key = queue[i], cell = key >> 2, d = key & 3;
    if (flat[cell] === "D") return moves[key];
    go(cell, d, moves[key] + 1);
    go(cell, (d + 1) % 4, moves[key] + 1);
  }
  return -1;
}

console.log(fewestMoves(data.slice(2)));
