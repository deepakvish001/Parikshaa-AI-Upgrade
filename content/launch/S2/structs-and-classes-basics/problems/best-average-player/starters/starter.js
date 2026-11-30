const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Return the sum of p.scores.
function totalOf(p) {
  // TODO: your code here
  return 0;
}

// Return the index of the player with the best average.
// Two averages that are equal as fractions are a tie: return the first such player.
// Products of a total and a count can pass 2^53: use BigInt for them.
function bestPlayer(players) {
  // TODO: your code here
  return 0;
}

// Return the average of p.scores times 100, rounded half up, as a BigInt.
// Example: scores 1 0 0 0 0 0 0 0 have average 0.125, so return 13n.
function avgHundredths(p) {
  // TODO: your code here
  return 0n;
}

const n = Number(data[0]);
const players = [];
let pos = 1;
for (let i = 0; i < n; i++) {
  const name = data[pos];
  const k = Number(data[pos + 1]);
  const scores = [];
  for (let j = 0; j < k; j++) scores.push(Number(data[pos + 2 + j]));
  players.push({ name, scores });
  pos += 2 + k;
}
const b = bestPlayer(players);
const h = avgHundredths(players[b]);
process.stdout.write(players[b].name + " " + (h / 100n) + "." + String(h % 100n).padStart(2, "0") + "\n");
