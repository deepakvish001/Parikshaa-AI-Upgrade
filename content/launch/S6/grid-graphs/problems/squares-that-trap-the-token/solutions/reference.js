const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// board holds n strings of . and #. Return the number of trap squares.
function trappedSquares(board) {
  const n = board.length, m = board[0].length;
  const open = new Uint8Array(n * m);
  const todo = [];
  for (let v = 0; v < n * m; v++) {
    const r = Math.floor(v / m), c = v % m;
    open[v] = board[r][c] === "." ? 1 : 0;
    if (open[v] && (r === 0 || r === n - 1 || c === 0 || c === m - 1)) {
      open[v] = 0;
      todo.push(v);
    }
  }
  while (todo.length) {
    const v = todo.pop();
    const r = Math.floor(v / m), c = v % m;
    for (const [a, b] of [[r + 1, c], [r - 1, c], [r, c + 1], [r, c - 1]]) {
      if (a >= 0 && a < n && b >= 0 && b < m && open[a * m + b]) {
        open[a * m + b] = 0;
        todo.push(a * m + b);
      }
    }
  }
  return open.reduce((sum, x) => sum + x, 0);
}

const n = Number(data[0]);
console.log(trappedSquares(data.slice(2, 2 + n)));
