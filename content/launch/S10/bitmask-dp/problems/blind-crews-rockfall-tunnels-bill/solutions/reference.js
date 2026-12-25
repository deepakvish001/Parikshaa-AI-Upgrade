const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// crews: pairs [fee, list of tunnels 1..n]. Return the expected fee, or -1.
function cheapestClearing(n, crews) {
  const full = (1 << n) - 1;
  let covered = 0;
  const lists = crews.map(([fee, tunnels]) => {
    let mask = 0;
    for (const t of tunnels) mask |= 1 << (t - 1);
    covered |= mask;
    return [fee * tunnels.length, mask];
  });
  if (covered !== full) return -1;
  const expect = new Float64Array(full + 1);
  for (let done = full - 1; done >= 0; done--) {
    let best = Infinity;
    for (const [cost, mask] of lists) {
      let rest = mask & ~done;
      if (!rest) continue;
      let total = cost;
      let fresh = 0;
      for (; rest; rest &= rest - 1) {
        total += expect[done | (rest & -rest)];
        fresh++;
      }
      if (total / fresh < best) best = total / fresh;
    }
    expect[done] = best;
  }
  return expect[0];
}

const n = data[0];
const m = data[1];
let at = 2;
const crews = [];
for (let j = 0; j < m; j++) {
  const fee = data[at];
  const s = data[at + 1];
  crews.push([fee, data.slice(at + 2, at + 2 + s)]);
  at += 2 + s;
}
const answer = cheapestClearing(n, crews);
console.log(answer < 0 ? "-1" : answer.toFixed(9));
