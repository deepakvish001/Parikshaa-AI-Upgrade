const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// distance from all the start cells, moving only over cells that are not blocked
function spread(text, width, todo, blocked) {
  const dist = new Int32Array(text.length).fill(text.length);
  for (const at of todo) dist[at] = 0;
  const steps = [-width, width, -1, 1];
  for (let head = 0; head < todo.length; head++) {
    const at = todo[head];
    for (const d of steps) {
      const to = at + d;
      if (dist[to] === text.length && !blocked.includes(text[to])) {
        dist[to] = dist[at] + 1;
        todo.push(to);
      }
    }
  }
  return dist;
}

// grid is an array of equal-length strings. Return the longest wait, -1 or 1000000000.
function longestWait(grid) {
  const width = grid[0].length + 2;
  const edge = "#".repeat(width);
  const text = edge + grid.map((row) => "#" + row + "#").join("") + edge;
  const never = text.length;
  const start = text.indexOf("S");
  const goal = text.indexOf("E");
  const burning = [];
  for (let at = 0; at < never; at++) if (text[at] === "F") burning.push(at);
  const fire = spread(text, width, burning, "#");
  const walk = spread(text, width, [start], "#F");
  if (walk[goal] === never) return -1;
  if (fire[goal] === never) return 1000000000;
  const slack = fire[goal] - walk[goal];
  if (slack < 0) return -1;
  const when = new Int32Array(never).fill(-1);
  when[start] = slack;
  const todo = fire[start] > slack ? [start] : [];
  for (let head = 0; head < todo.length; head++) {
    const at = todo[head];
    const minute = when[at] + 1;
    for (const d of [-width, width, -1, 1]) {
      const to = at + d;
      if (text[to] === "#" || when[to] >= 0) continue;
      if (to === goal && fire[to] >= minute) return slack;
      if (fire[to] > minute) {
        when[to] = minute;
        todo.push(to);
      }
    }
  }
  return slack - 1;
}

console.log(longestWait(data.slice(2)));
