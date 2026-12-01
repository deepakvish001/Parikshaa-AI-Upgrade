const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Sweep over arrivals (+g) and departures (-g); when exactly one guard is on duty, the sum
// of the numbers on duty is that guard. Returns [total, best guard or -1, its time, longest].
function soloDuty(gs, ls, rs) {
  const n = gs.length;
  const ev = [];
  for (let k = 0; k < n; k++) {
    ev.push([ls[k], gs[k]]);
    ev.push([rs[k], -gs[k]]);
  }
  ev.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const solo = new Float64Array(100001);
  let total = 0, longest = 0, runLen = 0, idsum = 0, runG = -1, count = 0;
  let i = 0;
  const m = ev.length;
  while (i < m) {
    const t = ev[i][0];
    while (i < m && ev[i][0] === t) {
      count += ev[i][1] > 0 ? 1 : -1;
      idsum += ev[i][1];
      i++;
    }
    if (i === m) break;
    const length = ev[i][0] - t;
    if (count === 1) {
      const who = idsum;
      total += length;
      solo[who] += length;
      if (runG === who) runLen += length;
      else { runG = who; runLen = length; }
      longest = Math.max(longest, runLen);
    } else {
      runG = -1; runLen = 0;
    }
  }
  let bestG = -1, best = 0;
  for (let g = 1; g <= 100000; g++) if (solo[g] > best) { best = solo[g]; bestG = g; }
  return [total, bestG, best, longest];
}

const n = Number(data[0]);
const gs = new Array(n), ls = new Array(n), rs = new Array(n);
for (let k = 0; k < n; k++) {
  gs[k] = Number(data[1 + 3 * k]);
  ls[k] = Number(data[2 + 3 * k]);
  rs[k] = Number(data[3 + 3 * k]);
}
console.log(soloDuty(gs, ls, rs).join(" "));
