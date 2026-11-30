const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// The sum of one player's scores. At most 10^11, so a Number is exact.
function totalOf(p) {
  let total = 0;
  for (const s of p.scores) total += s;
  return total;
}

// cur * bk and bestTotal * k can reach 10^16, above 2^53, so compare with BigInt.
// Strict > keeps the first player on a tie.
function bestPlayer(players) {
  let best = 0;
  let bestTotal = BigInt(totalOf(players[0]));
  for (let i = 1; i < players.length; i++) {
    const cur = BigInt(totalOf(players[i]));
    const k = BigInt(players[i].scores.length);
    const bk = BigInt(players[best].scores.length);
    if (cur * bk > bestTotal * k) {
      best = i;
      bestTotal = cur;
    }
  }
  return best;
}

// The average times 100, rounded half up: (200 * total + k) / (2 * k), with integer division.
function avgHundredths(p) {
  const k = BigInt(p.scores.length);
  return (200n * BigInt(totalOf(p)) + k) / (2n * k);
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
