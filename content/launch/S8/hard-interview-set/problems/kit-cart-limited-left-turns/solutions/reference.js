const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function fewestMoves(grid, K) {
  const R = grid.length, C = grid[0].length, W = C + 2, layers = K + 1;
  const flat = "#".repeat(W) + grid.map((row) => "#" + row + "#").join("") + "#".repeat(W);
  const step = [-W, 1, W, -1];
  const seen = new Uint8Array(flat.length * 4 * layers);
  const queue = new Int32Array(flat.length * 4 * layers + 8);
  const start = flat.indexOf("S");
  let head = 0, tail = 0, moves = 0, first = true;
  for (let d = 0; d < 4; d++) queue[tail++] = (start * 4 + d) * layers;
  while (head < tail) {
    const end = tail;
    while (head < end) {
      const key = queue[head++];
      const used = key % layers;
      const rest = (key - used) / layers;
      const d = rest % 4, cell = rest >> 2;
      for (let turn = 0; turn < 3; turn++) {
        if (first && turn > 0) break;
        if (turn === 2 && used >= K) break;
        const nd = turn === 0 ? d : turn === 1 ? (d + 1) % 4 : (d + 3) % 4;
        const nu = used + (turn === 2 ? 1 : 0);
        const to = cell + step[nd];
        if (flat[to] === "#") continue;
        if (flat[to] === "T") return moves + 1;
        const next = (to * 4 + nd) * layers + nu;
        if (!seen[next]) {
          seen[next] = 1;
          queue[tail++] = next;
        }
      }
    }
    first = false;
    moves++;
  }
  return -1;
}

console.log(fewestMoves(data.slice(3), Number(data[2])));
