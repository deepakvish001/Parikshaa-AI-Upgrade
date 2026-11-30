const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Return the total runs of all players of team t ("A" or "B").
function teamTotal(players, t) {
  // TODO: your code here
  return 0;
}

// Return "TIE" if the totals are equal. Otherwise return the name of the
// top scorer of the winning team (the first one on a tie).
function winnerLine(players, totalA, totalB) {
  // TODO: your code here
  return "TIE";
}

const n = Number(data[0]);
const players = [];
for (let i = 0; i < n; i++) players.push({ name: data[1 + 3 * i], team: data[2 + 3 * i], runs: Number(data[3 + 3 * i]) });
const sa = teamTotal(players, "A");
const sb = teamTotal(players, "B");
const line = winnerLine(players, sa, sb);
process.stdout.write(sa + " " + sb + "\n" + line + "\n");
