const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// board[r][c], row 0 is the top. Return the fewest throws, or -1.
function minThrows(n, board) {
  const last = n * n;
  const throwsTo = new Int32Array(last + 1).fill(-1);
  throwsTo[1] = 0;
  const order = [1];
  for (let at = 0; at < order.length; at++) {
    const square = order[at];
    for (let step = square + 1; step <= square + 6 && step <= last; step++) {
      const row = Math.floor((step - 1) / n);
      let col = (step - 1) % n;
      if (row % 2 === 1) col = n - 1 - col;
      const jump = board[n - 1 - row][col];
      const to = jump === -1 ? step : jump;
      if (throwsTo[to] === -1) {
        throwsTo[to] = throwsTo[square] + 1;
        order.push(to);
      }
    }
  }
  return throwsTo[last];
}

const n = data[0];
const board = [];
for (let r = 0; r < n; r++) board.push(data.slice(1 + r * n, 1 + (r + 1) * n));
console.log(minThrows(n, board));
