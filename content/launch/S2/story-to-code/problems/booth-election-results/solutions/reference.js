const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Index of the biggest value. We move only on a strictly bigger value,
// so on a tie the smaller index stays the leader.
function leaderOf(a) {
  let best = 0;
  for (let j = 1; j < a.length; j++) if (a[j] > a[best]) best = j;
  return best;
}

// Add one booth: its votes go into the totals, and its leader wins one more booth.
function addBooth(totals, won, row) {
  for (let j = 0; j < row.length; j++) totals[j] += row[j];
  won[leaderOf(row)]++;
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
