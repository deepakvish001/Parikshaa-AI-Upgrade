const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function solveFee(n, p, a, fee) {
  const total = new Float64Array(n + 1);
  const count = new Float64Array(n + 1);
  const grow = new Float64Array(n + 1).fill(-fee);
  const growCount = new Float64Array(n + 1).fill(1);
  for (let v = n; v >= 1; v--) {
    const below = total[v];
    const belowCount = count[v];
    const start = a[v] + below + grow[v];
    const startCount = belowCount + growCount[v];
    const useStart = start > below || (start === below && startCount < belowCount);
    const best = useStart ? start : below;
    const bestCount = useStart ? startCount : belowCount;
    const up = p[v];
    total[up] += best;
    count[up] += bestCount;
    const gain = start - best;
    const gainCount = startCount - bestCount;
    if (gain > grow[up] || (gain === grow[up] && gainCount < growCount[up])) {
      grow[up] = gain;
      growCount[up] = gainCount;
    }
  }
  return [total[0], count[0]];
}

// p and a are indexed from 1; p[i] is for i = 2..n. Return the best profit.
function bestRounds(n, k, p, a) {
  let low = -100000000;
  let high = 100000000;
  while (low < high) {
    const mid = Math.floor((low + high) / 2);
    if (solveFee(n, p, a, mid)[1] <= k) high = mid;
    else low = mid + 1;
  }
  return solveFee(n, p, a, low)[0] + low * k;
}

const n = data[0];
const k = data[1];
const a = [0, ...data.slice(2, 2 + n)];
const p = [0, 0, ...data.slice(2 + n)];
console.log(String(bestRounds(n, k, p, a)));
