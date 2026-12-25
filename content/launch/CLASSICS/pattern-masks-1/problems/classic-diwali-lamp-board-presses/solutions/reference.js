const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// grid holds r strings of 0 and 1. Return the fewest presses, or -1.
function fewestPresses(grid) {
  const r = grid.length, c = grid[0].length, n = r * c;
  let start = 0;
  const effect = new Int32Array(1 << n);
  for (let cell = 0; cell < n; cell++) {
    const y = Math.floor(cell / c), x = cell % c;
    if (grid[y][x] === "1") start |= 1 << cell;
    let flip = 1 << cell;
    if (y > 0) flip |= 1 << (cell - c);
    if (y < r - 1) flip |= 1 << (cell + c);
    if (x > 0) flip |= 1 << (cell - 1);
    if (x < c - 1) flip |= 1 << (cell + 1);
    for (let s = 0; s < 1 << cell; s++) effect[s | (1 << cell)] = effect[s] ^ flip;
  }
  let best = -1;
  for (let s = 0; s < 1 << n; s++) {
    if (effect[s] === start) {
      let used = 0;
      for (let t = s; t > 0; t &= t - 1) used++;
      if (best < 0 || used < best) best = used;
    }
  }
  return best;
}

const r = Number(data[0]);
console.log(fewestPresses(data.slice(2, 2 + r)));
