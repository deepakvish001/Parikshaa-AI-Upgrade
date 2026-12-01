const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Return true when runner a is strictly better than runner b:
// more points, or equal points and a smaller time.
function beats(a, b) {
  // TODO: your code here
  return false;
}

// Return the index of the winner. On a full tie, the first runner wins.
function winnerIndex(runners) {
  // TODO: your code here
  return 0;
}

const n = Number(data[0]);
const runners = [];
for (let i = 0; i < n; i++) runners.push({ name: data[1 + 3 * i], points: Number(data[2 + 3 * i]), time: Number(data[3 + 3 * i]) });
const w = winnerIndex(runners);
process.stdout.write(runners[w].name + "\n");
