const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the fewest knight moves from (0, 0) to (x, y).
function fewestKnightMoves(x, y) {
  x = Math.abs(x);
  y = Math.abs(y);
  const side = Math.max(x, y) + 5;
  const moves = new Int32Array(side * side).fill(-1);
  const p = [2, 1, 2, -1, 1, -2, -1, -2];
  const q = [1, 2, -1, 2, -2, 1, -2, -1];
  const goal = (x + 2) * side + y + 2;
  const order = [2 * side + 2];
  moves[order[0]] = 0;
  for (let head = 0; head < order.length; head++) {
    const cell = order[head];
    if (cell === goal) break;
    const i = Math.floor(cell / side);
    const j = cell % side;
    for (let k = 0; k < 8; k++) {
      const a = i + p[k];
      const b = j + q[k];
      if (a >= 0 && a < side && b >= 0 && b < side && moves[a * side + b] === -1) {
        moves[a * side + b] = moves[cell] + 1;
        order.push(a * side + b);
      }
    }
  }
  return moves[goal];
}

console.log(fewestKnightMoves(data[0], data[1]));
