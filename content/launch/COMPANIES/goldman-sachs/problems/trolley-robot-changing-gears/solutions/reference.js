const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function fewestMoves(grid, gears) {
  const rows = grid.length, cols = grid[0].length, k = gears.length;
  const seen = new Uint8Array(rows * cols * k);
  let frontier = [grid.join("").indexOf("S")];
  seen[frontier[0] * k] = 1;
  let moves = 0;
  const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];
  while (frontier.length > 0) {
    const step = gears[moves % k];
    moves++;
    const phase = moves % k;
    const found = [];
    for (const cell of frontier) {
      for (const [dr, dc] of dirs) {
        let r = Math.floor(cell / cols), c = cell % cols, ok = true;
        for (let s = 0; s < step && ok; s++) {
          r += dr;
          c += dc;
          ok = r >= 0 && r < rows && c >= 0 && c < cols && grid[r][c] !== "#";
        }
        if (!ok) continue;
        if (grid[r][c] === "T") return moves;
        const to = r * cols + c;
        if (!seen[to * k + phase]) {
          seen[to * k + phase] = 1;
          found.push(to);
        }
      }
    }
    frontier = found;
  }
  return -1;
}

const k = Number(data[2]);
const gears = data.slice(3, 3 + k).map(Number);
console.log(fewestMoves(data.slice(3 + k), gears));
