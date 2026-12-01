const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0).map(Number);

// Returns the number of rounds in which at least one student steps out.
// The stack keeps students still waiting for a taller-or-equal student behind them;
// heights on it strictly fall from bottom to top. stR[j] is the round in which stH[j] steps out (0 = never).
function roundsToSettle(h) {
  const stH = [], stR = [];
  let best = 0;
  for (const x of h) {
    let r = 0;
    while (stH.length > 0 && stH[stH.length - 1] <= x) {
      r = Math.max(r, stR[stR.length - 1]);
      stH.pop();
      stR.pop();
    }
    r = stH.length === 0 ? 0 : r + 1;
    stH.push(x);
    stR.push(r);
    best = Math.max(best, r);
  }
  return best;
}

let pos = 0;
const t = data[pos++];
const out = [];
for (let q = 0; q < t; q++) {
  const n = data[pos++];
  out.push(String(roundsToSettle(data.slice(pos, pos + n))));
  pos += n;
}
console.log(out.join("\n"));
