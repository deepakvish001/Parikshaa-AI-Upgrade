const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// grid holds the rows. Return the string of moves, or "-1".
function treasureMoves(grid) {
  const r = grid.length;
  const c = grid[0].length;
  const flat = grid.join("");
  const start = flat.indexOf("S");
  const end = flat.indexOf("T");
  const d = new Int32Array(r * c).fill(-1);
  d[end] = 0;
  const queue = [end];
  for (let head = 0; head < queue.length; head++) {
    const u = queue[head];
    const i = Math.floor(u / c);
    const j = u % c;
    for (const v of [i + 1 < r ? u + c : -1, i > 0 ? u - c : -1, j + 1 < c ? u + 1 : -1, j > 0 ? u - 1 : -1]) {
      if (v >= 0 && d[v] < 0 && flat[v] !== "#") {
        d[v] = d[u] + 1;
        queue.push(v);
      }
    }
  }
  if (d[start] < 0) return "-1";
  let at = start;
  const moves = [];
  while (at !== end) {
    const i = Math.floor(at / c);
    const j = at % c;
    const to = [i + 1 < r ? at + c : -1, j > 0 ? at - 1 : -1, j + 1 < c ? at + 1 : -1, i > 0 ? at - c : -1];
    const k = to.findIndex((v) => v >= 0 && d[v] === d[at] - 1);
    moves.push("DLRU"[k]);
    at = to[k];
  }
  return moves.join("");
}

console.log(treasureMoves(data.slice(2)));
