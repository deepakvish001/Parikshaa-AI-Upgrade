const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function maroonedPatches(grid) {
  const r = grid.length, c = grid[0].length;
  const seen = new Uint8Array(r * c);
  let patches = 0, biggest = 0;
  for (let s = 0; s < r * c; s++) {
    if (grid[Math.floor(s / c)][s % c] !== "." || seen[s]) continue;
    seen[s] = 1;
    const todo = [s];
    let size = 0, edge = false;
    while (todo.length) {
      const cell = todo.pop();
      const a = Math.floor(cell / c), b = cell % c;
      size++;
      if (a === 0 || b === 0 || a === r - 1 || b === c - 1) edge = true;
      for (const [x, y] of [[a + 1, b], [a - 1, b], [a, b + 1], [a, b - 1]]) {
        if (x < 0 || y < 0 || x >= r || y >= c || grid[x][y] !== "." || seen[x * c + y]) continue;
        seen[x * c + y] = 1;
        todo.push(x * c + y);
      }
    }
    if (!edge) {
      patches++;
      biggest = Math.max(biggest, size);
    }
  }
  return [patches, biggest];
}

console.log(maroonedPatches(data.slice(2)).join(" "));
