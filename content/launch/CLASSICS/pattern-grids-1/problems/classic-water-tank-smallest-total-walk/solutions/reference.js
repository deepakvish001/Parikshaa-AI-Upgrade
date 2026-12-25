const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// grid is an array of equal-length strings. Return the smallest sum, or -1.
function tankWalk(grid) {
  const width = grid[0].length + 2;
  const edge = "#".repeat(width);
  const text = edge + grid.map((row) => "#" + row + "#").join("") + edge;
  const cells = text.length;
  const total = new Int32Array(cells);
  const reached = new Int32Array(cells);
  const dist = new Int32Array(cells);
  const steps = [-width, width, -1, 1];
  let houses = 0;
  for (let house = 0; house < cells; house++) {
    if (text[house] !== "H") continue;
    houses++;
    const seen = new Uint8Array(cells);
    const queue = [house];
    dist[house] = 0;
    for (let head = 0; head < queue.length; head++) {
      const at = queue[head];
      for (const d of steps) {
        const to = at + d;
        if (!seen[to] && text[to] === ".") {
          seen[to] = 1;
          dist[to] = dist[at] + 1;
          total[to] += dist[to];
          reached[to]++;
          queue.push(to);
        }
      }
    }
  }
  let best = -1;
  for (let at = 0; at < cells; at++) {
    if (text[at] === "." && reached[at] === houses && (best < 0 || total[at] < best)) best = total[at];
  }
  return best;
}

console.log(tankWalk(data.slice(2)));
