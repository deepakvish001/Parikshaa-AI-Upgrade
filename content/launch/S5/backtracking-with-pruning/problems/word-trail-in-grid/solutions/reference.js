const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

const STEPS = [[-1, 0], [1, 0], [0, -1], [0, 1]]; // up, down, left, right: side neighbours only

function traceFrom(grid, word, k, i, j) {
  // Off the board, a wrong letter, or a cell already on the trail ('#' matches no letter).
  if (i < 0 || i >= grid.length || j < 0 || j >= grid[0].length || grid[i][j] !== word[k]) return false;
  // Base case: the last letter matched.
  if (k === word.length - 1) return true;
  const keep = grid[i][j];
  grid[i][j] = "#";
  let ok = false;
  for (const [di, dj] of STEPS) {
    if (traceFrom(grid, word, k + 1, i + di, j + dj)) {
      ok = true;
      break;
    }
  }
  grid[i][j] = keep; // unchoose
  return ok;
}

function hasTrail(grid, word, have) {
  // Prune before searching: a letter needed more often than the grid has it means no.
  const need = {};
  for (const ch of word) need[ch] = (need[ch] || 0) + 1;
  for (const ch in need) if (need[ch] > (have[ch] || 0)) return false;
  for (let i = 0; i < grid.length; i++)
    for (let j = 0; j < grid[0].length; j++) if (traceFrom(grid, word, 0, i, j)) return true;
  return false;
}

const r = Number(data[0]);
const q = Number(data[2]);
const grid = [];
const have = {};
for (let i = 0; i < r; i++) {
  grid.push(data[3 + i].split(""));
  for (const ch of data[3 + i]) have[ch] = (have[ch] || 0) + 1;
}
const out = [];
for (let t = 0; t < q; t++) out.push(hasTrail(grid, data[3 + r + t], have) ? "YES" : "NO");
process.stdout.write(out.join("\n") + "\n");
