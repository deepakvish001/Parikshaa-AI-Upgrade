const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// grid is an array of equal-length strings. Return the fewest pushes, or -1.
function fewestPushes(grid) {
  const width = grid[0].length + 2;
  const edge = "#".repeat(width);
  const text = edge + grid.map((row) => "#" + row + "#").join("") + edge;
  const goal = text.indexOf("T");
  const steps = [-width, width, -1, 1];
  const seen = new Uint8Array(text.length * 4);
  const queue = [[text.indexOf("B"), text.indexOf("S"), 0]];
  for (let head = 0; head < queue.length; head++) {
    const [crate, man, pushes] = queue[head];
    const reach = new Uint8Array(text.length);
    reach[man] = 1;
    const todo = [man];
    while (todo.length > 0) {
      const at = todo.pop();
      for (const d of steps) {
        const to = at + d;
        if (!reach[to] && text[to] !== "#" && to !== crate) {
          reach[to] = 1;
          todo.push(to);
        }
      }
    }
    for (let k = 0; k < 4; k++) {
      const d = steps[k];
      const to = crate + d;
      if (reach[crate - d] && text[to] !== "#" && !seen[to * 4 + k]) {
        if (to === goal) return pushes + 1;
        seen[to * 4 + k] = 1;
        queue.push([to, crate, pushes + 1]);
      }
    }
  }
  return -1;
}

console.log(fewestPushes(data.slice(2)));
