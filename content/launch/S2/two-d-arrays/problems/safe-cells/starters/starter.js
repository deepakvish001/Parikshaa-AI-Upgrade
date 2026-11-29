const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// The 4 neighbours: up, down, left, right.
const dr = [-1, 1, 0, 0];
const dc = [0, 0, -1, 1];

// Return a new grid: every '.' becomes the number of mines among its 4 neighbours, '*' stays.
function markCounts(g) {
  const n = g.length;
  const m = g[0].length;
  const result = g.slice();
  // TODO: your code here
  return result;
}

const n = Number(data[0]);
const g = data.slice(2, 2 + n);
process.stdout.write(markCounts(g).join("\n") + "\n");
