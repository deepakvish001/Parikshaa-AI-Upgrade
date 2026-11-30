const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

let grid, slots, words, used; // grid of chars ('+', '-', letters), slot cell lists, words, used flags

// A slot is a maximal run of non-wall cells, across or down, of length at least 2.
function findSlots(rows, cols) {
  const found = [];
  for (let r = 0; r < rows; r++)
    for (let c = 0; c < cols; ) {
      if (grid[r][c] === "+") { c++; continue; }
      const start = c;
      while (c < cols && grid[r][c] !== "+") c++;
      if (c - start >= 2) {
        const s = [];
        for (let x = start; x < c; x++) s.push([r, x]);
        found.push(s);
      }
    }
  for (let c = 0; c < cols; c++)
    for (let r = 0; r < rows; ) {
      if (grid[r][c] === "+") { r++; continue; }
      const start = r;
      while (r < rows && grid[r][c] !== "+") r++;
      if (r - start >= 2) {
        const s = [];
        for (let y = start; y < r; y++) s.push([y, c]);
        found.push(s);
      }
    }
  return found;
}

// Slots 0 .. k - 1 hold a word each. Return true when every slot is filled.
function fillSlots(k) {
  if (k === slots.length) return true;
  const cells = slots[k];
  for (let i = 0; i < words.length; i++) {
    const word = words[i];
    if (used[i] || word.length !== cells.length) continue;
    if (cells.some(([r, c], j) => grid[r][c] !== "-" && grid[r][c] !== word[j])) continue;
    const wrote = [];
    cells.forEach(([r, c], j) => {
      if (grid[r][c] === "-") {
        grid[r][c] = word[j];
        wrote.push([r, c]);
      }
    });
    used[i] = true;
    if (fillSlots(k + 1)) return true;
    used[i] = false;
    for (const [r, c] of wrote) grid[r][c] = "-";
  }
  return false;
}

let pos = 0;
const t = Number(data[pos++]);
const out = [];
for (let q = 0; q < t; q++) {
  const rows = Number(data[pos++]), cols = Number(data[pos++]), k = Number(data[pos++]);
  grid = [];
  for (let r = 0; r < rows; r++) grid.push(data[pos++].split(""));
  words = data.slice(pos, pos + k);
  pos += k;
  used = new Array(k).fill(false);
  slots = findSlots(rows, cols);
  fillSlots(0);
  for (const row of grid) out.push(row.join(""));
}
process.stdout.write(out.join("\n") + "\n");
