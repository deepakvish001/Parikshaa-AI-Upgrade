const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((x) => x.length > 0);

// The grid with a border of walls, as one flat array: cell (i, j) is at (i + 1) * w + (j + 1).
function longestPath(rows) {
  const r = rows.length;
  const c = rows[0].length;
  const w = c + 2;
  const size = (r + 2) * w;
  const free = new Uint8Array(size);
  const colour = new Uint8Array(size);
  const mark = new Int32Array(size);
  const stack = new Int32Array(size);
  let start = 0;
  let end = 0;
  for (let i = 0; i < r; i++) {
    for (let j = 0; j < c; j++) {
      const p = (i + 1) * w + (j + 1);
      free[p] = rows[i][j] !== "#" ? 1 : 0;
      colour[p] = (i + j) % 2;
      if (rows[i][j] === "S") start = p;
      if (rows[i][j] === "E") end = p;
    }
  }
  const steps = [-w, w, -1, 1];
  const count = [0, 0];
  let stamp = 0;
  let best = -1;

  // Flood fill from p over free cells not on the path: how many of each colour, and is E reached?
  function bound(p) {
    stamp++;
    mark[p] = stamp;
    let top = 0;
    stack[top++] = p;
    count[0] = 0;
    count[1] = 0;
    let reachEnd = false;
    while (top > 0) {
      const q = stack[--top];
      for (const d of steps) {
        const x = q + d;
        if (free[x] && mark[x] !== stamp) {
          mark[x] = stamp;
          count[colour[x]]++;
          if (x === end) reachEnd = true;
          stack[top++] = x;
        }
      }
    }
    return reachEnd;
  }

  // The path ends at p and has length cells; p is not marked yet.
  function walk(p, length) {
    if (p === end) {
      if (length > best) best = length;
      return;
    }
    // Prune 1: E is cut off, so this path can never finish.
    if (!bound(p)) return;
    // Prune 2: even using every reachable cell, the path cannot beat best.
    const other = count[1 - colour[p]];
    const same = count[colour[p]];
    let more = Math.min(other, same + 1) + Math.min(same, other);
    if ((more % 2 === 1) !== (colour[end] !== colour[p])) more--;
    if (length + more <= best) return;
    free[p] = 0; // choose
    for (const d of steps) if (free[p + d]) walk(p + d, length + 1); // explore
    free[p] = 1; // unchoose
  }

  walk(start, 1);
  return best;
}

const t = Number(data[0]);
let k = 1;
const out = [];
for (let q = 0; q < t; q++) {
  const r = Number(data[k]);
  const rows = data.slice(k + 2, k + 2 + r);
  k += 2 + r;
  out.push(String(longestPath(rows)));
}
process.stdout.write(out.join("\n") + "\n");
