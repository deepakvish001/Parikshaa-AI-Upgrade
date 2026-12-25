const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// grid holds r strings of length c. Return the fewest steps, or -1.
function fewestSteps(grid) {
  const width = grid[0].length + 2;
  const wall = "#".repeat(width);
  const cells = wall + grid.map((row) => "#" + row + "#").join("") + wall;
  let total = 0;
  for (const ch of cells) if (ch >= "a" && ch <= "f") total++;
  const full = (1 << total) - 1;
  if (full === 0) return 0;
  const start = cells.indexOf("@");
  const seen = new Uint8Array(cells.length * 64);
  seen[start * 64] = 1;
  let frontier = [start * 64];
  let steps = 0;
  const moves = [-1, 1, -width, width];
  while (frontier.length > 0) {
    steps++;
    const following = [];
    for (const state of frontier) {
      const pos = state >> 6, keys = state & 63;
      for (const d of moves) {
        const p = pos + d;
        const ch = cells[p];
        if (ch === "#") continue;
        let have = keys;
        if (ch >= "a" && ch <= "f") have |= 1 << (ch.charCodeAt(0) - 97);
        else if (ch >= "A" && ch <= "F" && !((keys >> (ch.charCodeAt(0) - 65)) & 1)) continue;
        if (seen[p * 64 + have]) continue;
        if (have === full) return steps;
        seen[p * 64 + have] = 1;
        following.push(p * 64 + have);
      }
    }
    frontier = following;
  }
  return -1;
}

const r = Number(data[0]);
console.log(fewestSteps(data.slice(2, 2 + r)));
