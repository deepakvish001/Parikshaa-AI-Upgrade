const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// True when runner a is strictly better than runner b.
function beats(a, b) {
  if (a.points !== b.points) return a.points > b.points;
  return a.time < b.time;
}

// Keep the index of the best runner. A full tie never moves best, so the first one stays.
function winnerIndex(runners) {
  let best = 0;
  for (let i = 1; i < runners.length; i++) {
    if (beats(runners[i], runners[best])) best = i;
  }
  return best;
}

const n = Number(data[0]);
const runners = [];
for (let i = 0; i < n; i++) runners.push({ name: data[1 + 3 * i], points: Number(data[2 + 3 * i]), time: Number(data[3 + 3 * i]) });
const w = winnerIndex(runners);
process.stdout.write(runners[w].name + "\n");
