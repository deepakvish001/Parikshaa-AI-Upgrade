const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// events: array of [type, p, x]. Return the answers of type 2.
function roundsWon(score, events) {
  const n = score.length;
  const top = new Array(2 * n).fill(0);
  for (let i = 0; i < n; i++) top[n + i] = score[i];
  for (let v = n - 1; v > 0; v--) top[v] = Math.max(top[2 * v], top[2 * v + 1]);
  const answers = [];
  for (const [kind, p, x] of events) {
    let v = n + p - 1;
    if (kind === 1) {
      top[v] = x;
      for (v >>= 1; v > 0; v >>= 1) top[v] = Math.max(top[2 * v], top[2 * v + 1]);
      continue;
    }
    const mine = top[v];
    let wins = 0;
    while (v > 1) {
      const other = top[v ^ 1];
      if (other > mine || (other === mine && v % 2 === 1)) break;
      wins++;
      v >>= 1;
    }
    answers.push(wins);
  }
  return answers;
}

const [n, q] = data;
const score = data.slice(2, 2 + n);
const events = [];
for (let i = 0; i < q; i++) events.push(data.slice(2 + n + 3 * i, 5 + n + 3 * i));
console.log(roundsWon(score, events).join("\n"));
