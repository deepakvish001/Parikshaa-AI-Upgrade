const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function leastGrumbling(t, w) {
  const jobs = t.map((minutes, i) => [minutes, w[i]]);
  jobs.sort((a, b) => a[0] * b[1] - b[0] * a[1]);
  let after = w.reduce((s, v) => s + v, 0);
  let clock = 0, total = 0, best = 0;
  for (const [minutes, weight] of jobs) {
    clock += minutes;
    after -= weight;
    total += weight * clock;
    best = Math.max(best, weight * clock + minutes * after);
  }
  return total - best;
}

const n = data[0], t = [], w = [];
for (let i = 0; i < n; i++) {
  t.push(data[2 * i + 1]);
  w.push(data[2 * i + 2]);
}
console.log(String(leastGrumbling(t, w)));
