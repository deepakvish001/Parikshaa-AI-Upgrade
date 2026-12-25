const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// board holds n strings of . # S E. Return the fewest moves, or -1.
function fewestMoves(board) {
  const n = board.length, m = board[0].length;
  const cells = board.join("");
  const moves = [[[1, 0], [-1, 0], [0, 1], [0, -1]], [[1, 1], [1, -1], [-1, 1], [-1, -1]]];
  const dist = new Int32Array(2 * n * m).fill(-1);
  const queue = [2 * cells.indexOf("S")];
  dist[queue[0]] = 0;
  for (let head = 0; head < queue.length; head++) {
    const state = queue[head];
    const parity = state % 2, v = (state - parity) / 2;
    const r = Math.floor(v / m), c = v % m;
    for (const [dr, dc] of moves[parity]) {
      const a = r + dr, b = c + dc;
      if (a < 0 || a >= n || b < 0 || b >= m || cells[a * m + b] === "#") continue;
      const nxt = 2 * (a * m + b) + 1 - parity;
      if (dist[nxt] >= 0) continue;
      dist[nxt] = dist[state] + 1;
      if (cells[a * m + b] === "E") return dist[nxt];
      queue.push(nxt);
    }
  }
  return -1;
}

const n = Number(data[0]);
console.log(fewestMoves(data.slice(2, 2 + n)));
