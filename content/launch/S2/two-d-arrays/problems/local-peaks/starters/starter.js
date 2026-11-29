const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// The 4 neighbours: up, down, left, right.
const dr = [-1, 1, 0, 0];
const dc = [0, 0, -1, 1];

// Return how many cells are strictly bigger than every neighbour they have.
function countPeaks(g) {
  const n = g.length;
  const m = g[0].length;
  let peaks = 0;
  // TODO: your code here
  return peaks;
}

const n = Number(data[0]);
const m = Number(data[1]);
const g = [];
let k = 2;
for (let r = 0; r < n; r++) {
  const row = new Array(m);
  for (let c = 0; c < m; c++) row[c] = Number(data[k++]);
  g.push(row);
}
process.stdout.write(String(countPeaks(g)) + "\n");
