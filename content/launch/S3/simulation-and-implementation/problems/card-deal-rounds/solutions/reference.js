// Deal every card; the turn moves 1 seat, or 2 seats after a joker (0).
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0];
const p = data[1];
const hands = Array.from({ length: p }, () => []);
let turn = 0;
for (let i = 0; i < n; i++) {
  const c = data[2 + i];
  hands[turn].push(c);
  turn = (turn + (c === 0 ? 2 : 1)) % p;
}
process.stdout.write(hands.map((h) => [h.length].concat(h).join(" ")).join("\n") + "\n");
