const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Return the index of the biggest value in a. On a tie, the smaller index wins.
function leaderOf(a) {
  // TODO: your code here
  return 0;
}

// Add one booth: add row[j] to totals[j] for every candidate j,
// and give one more booth to the leader of row (use leaderOf).
function addBooth(totals, won, row) {
  // TODO: your code here
}

const b = Number(data[0]), m = Number(data[1]);
const totals = new Array(m).fill(0), won = new Array(m).fill(0);
let pos = 2;
for (let i = 0; i < b; i++) {
  const row = new Array(m);
  for (let j = 0; j < m; j++) row[j] = Number(data[pos++]);
  addBooth(totals, won, row);
}
process.stdout.write(leaderOf(totals) + 1 + "\n" + won.join(" ") + "\n");
