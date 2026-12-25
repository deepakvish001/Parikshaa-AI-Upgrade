const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// board is an array of strings of 0 and 1. Return the fewest lit lamps.
function fewestLit(a, b, board) {
  const rowsShort = b <= a;
  const shortSide = Math.min(a, b), longSide = Math.max(a, b);
  const line = new Int32Array(longSide);
  for (let i = 0; i < board.length; i++) {
    for (let j = 0; j < board[i].length; j++) {
      if (board[i][j] !== "1") continue;
      if (rowsShort) line[j % a] ^= 1 << (i % b);
      else line[i % b] ^= 1 << (j % a);
    }
  }
  const cost = new Int32Array(1 << shortSide);
  for (let x = 1; x < cost.length; x++) cost[x] = cost[x >> 1] + (x & 1);
  for (let x = 0; x < cost.length; x++) cost[x] = Math.min(cost[x], shortSide - cost[x]);
  let best = shortSide * longSide;
  for (let flipped = 0; flipped < cost.length; flipped++) {
    let lit = 0;
    for (let j = 0; j < longSide; j++) lit += cost[flipped ^ line[j]];
    best = Math.min(best, lit);
  }
  return best;
}

console.log(fewestLit(Number(data[2]), Number(data[3]), data.slice(4)));
