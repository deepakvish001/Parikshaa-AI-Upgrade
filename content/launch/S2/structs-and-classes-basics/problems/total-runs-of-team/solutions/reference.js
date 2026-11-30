const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Add the runs of every player of team t. Totals stay below 2^53, so a Number is exact.
function teamTotal(players, t) {
  let total = 0;
  for (const p of players) {
    if (p.team === t) total += p.runs;
  }
  return total;
}

// Equal totals: no winner. Else the top scorer of the winning team, first one on a tie.
function winnerLine(players, totalA, totalB) {
  if (totalA === totalB) return "TIE";
  const win = totalA > totalB ? "A" : "B";
  let best = -1;
  for (let i = 0; i < players.length; i++) {
    if (players[i].team === win && (best === -1 || players[i].runs > players[best].runs)) best = i;
  }
  return players[best].name;
}

const n = Number(data[0]);
const players = [];
for (let i = 0; i < n; i++) players.push({ name: data[1 + 3 * i], team: data[2 + 3 * i], runs: Number(data[3 + 3 * i]) });
const sa = teamTotal(players, "A");
const sb = teamTotal(players, "B");
const line = winnerLine(players, sa, sb);
process.stdout.write(sa + " " + sb + "\n" + line + "\n");
