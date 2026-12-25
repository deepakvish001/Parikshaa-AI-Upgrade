const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function solveFee(n, x, w, d, fee) {
  const slope = new Float64Array(n);
  const base = new Float64Array(n);
  const runsAt = new Float64Array(n);
  const start = new Float64Array(n);
  let head = 0;
  let tail = 0;
  let cost = 0;
  let runs = 0;
  let hoses = 0;
  let moment = 0;
  for (let j = 0; j < n; j++) {
    const here = x[j];
    const high = cost + d[j] + fee + here * hoses - moment;
    const more = runs + 1;
    let begin = 0;
    while (tail > head) {
      const gap = here - slope[tail - 1];
      const diff = high - base[tail - 1];
      begin = more < runsAt[tail - 1] ? Math.ceil(diff / gap) : Math.floor(diff / gap) + 1;
      if (begin > start[tail - 1]) break;
      tail--;
      begin = 0;
    }
    slope[tail] = here;
    base[tail] = high;
    runsAt[tail] = more;
    start[tail] = begin;
    tail++;
    hoses += w[j];
    moment += w[j] * here;
    while (head + 1 < tail && start[head + 1] <= hoses) head++;
    cost = base[head] - slope[head] * hoses + moment;
    runs = runsAt[head];
  }
  return [cost, runs];
}

// x, w, d are indexed from 0. Return the smallest total cost.
function cheapestWells(n, k, x, w, d) {
  let low = -2000000000;
  let high = 60000000000;
  while (low < high) {
    const mid = Math.floor((low + high) / 2);
    if (solveFee(n, x, w, d, mid)[1] <= k) high = mid;
    else low = mid + 1;
  }
  return solveFee(n, x, w, d, low)[0] - low * k;
}

const n = data[0];
const k = data[1];
const x = [];
const w = [];
const d = [];
for (let i = 0; i < n; i++) {
  x.push(data[2 + 3 * i]);
  w.push(data[3 + 3 * i]);
  d.push(data[4 + 3 * i]);
}
console.log(String(cheapestWells(n, k, x, w, d)));
