const d = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function fewestRounds(k, a) {
  let most = 0;
  let full = 0;
  let total = 0;
  for (const x of a) {
    total += x;
    if (x > most) {
      most = x;
      full = 1;
    } else if (x === most) {
      full++;
    }
  }
  let rounds = Math.max(2 * most - 1, Math.ceil(total / k));
  if (rounds === 2 * most - 1 && full > k) rounds++;
  return rounds;
}

console.log(String(fewestRounds(d[1], d.slice(2))));
