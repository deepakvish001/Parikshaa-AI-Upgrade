const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the moves as a string over A, B, C, or "-1".
function binMoves(a, b, c, x, y, z) {
  const have = [a, b, c];
  const change = [x - a, y - b, z - c];
  if (change.every((d) => d === 0)) return "";
  if (change[0] + change[1] + change[2] !== 0 || (change[0] - change[1]) % 3 !== 0) return "-1";
  if (have.filter((v) => v === 0).length >= 2) return "-1";
  let total = Math.max(0, -change[0], -change[1], -change[2]);
  while ((change[0] + total) % 3 !== 0) total++;
  const owed = change.map((d) => (d + total) / 3);
  const moves = [];
  while (moves.length < total) {
    for (let i = 0; i < 3; i++) {
      const j = (i + 1) % 3;
      const k = (i + 2) % 3;
      if (owed[i] && have[j] && have[k]) {
        owed[i]--;
        have[i] += 2;
        have[j]--;
        have[k]--;
        moves.push("ABC"[i]);
        break;
      }
    }
  }
  return moves.join("");
}

const moves = binMoves(...data);
if (moves === "-1") console.log(-1);
else {
  console.log(moves.length);
  if (moves) console.log(moves);
}
