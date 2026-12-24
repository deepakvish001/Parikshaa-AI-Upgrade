const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function towerClusters(grid) {
  const r = grid.length, c = grid[0].length;
  const seen = new Uint8Array(r * c);
  let clusters = 0, biggest = 0;
  const steps = [[1, 0], [-1, 0], [0, 1], [0, -1]];
  for (let start = 0; start < r * c; start++) {
    if (seen[start] || grid[Math.floor(start / c)][start % c] !== "#") continue;
    clusters++;
    seen[start] = 1;
    const stack = [start];
    let size = 0;
    while (stack.length) {
      const cell = stack.pop();
      size++;
      for (const [x, y] of steps) {
        const a = Math.floor(cell / c) + x, b = (cell % c) + y;
        if (a >= 0 && a < r && b >= 0 && b < c && grid[a][b] === "#" && !seen[a * c + b]) {
          seen[a * c + b] = 1;
          stack.push(a * c + b);
        }
      }
    }
    biggest = Math.max(biggest, size);
  }
  return [clusters, biggest];
}

const r = Number(data[0]);
console.log(towerClusters(data.slice(2, 2 + r)).join(" "));
