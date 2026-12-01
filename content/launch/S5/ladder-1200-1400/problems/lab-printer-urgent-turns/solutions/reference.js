const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Jobs of the highest urgency left are printed next, in circle order, starting just after the
// last printed job. Lower jobs only rotate, so the circle order never changes.
function printTurns(u) {
  const n = u.length;
  const order = Array.from({ length: n }, (_, i) => i);
  order.sort((a, b) => (u[a] !== u[b] ? u[b] - u[a] : a - b));
  const turn = new Array(n).fill(0);
  let t = 0, last = -1;
  for (let s = 0; s < n; ) {
    let e = s;
    while (e < n && u[order[e]] === u[order[s]]) e++;
    const m = e - s;
    let k = 0;
    while (k < m && order[s + k] <= last) k++;
    for (let r = 0; r < m; r++) {
      const j = order[s + ((k + r) % m)];
      turn[j] = ++t;
    }
    last = order[s + ((k + m - 1) % m)];
    s = e;
  }
  return turn;
}

const n = Number(data[0]);
const u = new Array(n);
for (let i = 0; i < n; i++) u[i] = Number(data[1 + i]);
console.log(printTurns(u).join(" "));
