const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// grid is a list of strings; p holds the four cells as row, col from 0. Return the fewest steps or -1.
function fewestSteps(grid, rope, p) {
  const rows = grid.length;
  const wide = grid[0].length + 2;
  const cells = (rows + 2) * wide;
  const open = new Uint8Array(cells);
  for (let r = 0; r < rows; r++) for (let c = 0; c < wide - 2; c++) open[(r + 1) * wide + c + 1] = grid[r][c] === "." ? 1 : 0;
  const at = [0, 1, 2, 3].map((i) => (p[2 * i] + 1) * wide + p[2 * i + 1] + 1);
  const start = at[0] * cells + at[1];
  const goal = at[2] * cells + at[3];
  const seen = new Uint8Array(cells * cells);
  const queue = new Int32Array(cells * 61 + 5);
  seen[start] = 1;
  queue[0] = start;
  let head = 0;
  let tail = 1;
  let steps = 0;
  const moves = [1, -1, wide, -wide];
  while (head < tail) {
    if (seen[goal]) return steps;
    const end = tail;
    while (head < end) {
      const state = queue[head++];
      const a = Math.floor(state / cells);
      const b = state % cells;
      for (const d of moves) {
        for (let who = 0; who < 2; who++) {
          const u = who === 0 ? a + d : a;
          const v = who === 0 ? b : b + d;
          if (!open[u] || !open[v] || u === v) continue;
          if (Math.abs(Math.floor(u / wide) - Math.floor(v / wide)) + Math.abs((u % wide) - (v % wide)) > rope) continue;
          const key = u * cells + v;
          if (!seen[key]) {
            seen[key] = 1;
            queue[tail++] = key;
          }
        }
      }
    }
    steps++;
  }
  return -1;
}

const p = data.slice(3, 11).map((x) => Number(x) - 1);
console.log(fewestSteps(data.slice(11), Number(data[2]), p));
