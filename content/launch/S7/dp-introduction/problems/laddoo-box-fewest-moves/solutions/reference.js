const n = Number(require("fs").readFileSync(0, "utf8"));

function fewestMoves(n) {
  const moves = new Int32Array(n + 1);
  for (let x = 2; x <= n; x++) {
    let best = moves[x - 1];
    if (x % 2 === 0) best = Math.min(best, moves[x / 2]);
    if (x % 3 === 0) best = Math.min(best, moves[x / 3]);
    moves[x] = best + 1;
  }
  return moves[n];
}

console.log(fewestMoves(n));
