const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function upTo(a, x) {
  let lo = 0, hi = a.length;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (a[mid] <= x) lo = mid + 1;
    else hi = mid;
  }
  return lo;
}

// Booking i wants [start[i], end[i]], pays pay[i] and goes in direction way[i]. Return the largest total pay.
function bestPay(n, gap, start, end, pay, way) {
  const order = Array.from({ length: n }, (_, i) => i).sort((a, b) => end[a] - end[b]);
  const ends = [[], []];
  const tops = [[0], [0]];
  let answer = 0;
  for (const i of order) {
    const w = way[i];
    const same = tops[w][upTo(ends[w], start[i])];
    const other = tops[1 - w][upTo(ends[1 - w], start[i] - gap)];
    const total = Math.max(same, other) + pay[i];
    ends[w].push(end[i]);
    tops[w].push(Math.max(tops[w][tops[w].length - 1], total));
    answer = Math.max(answer, total);
  }
  return answer;
}

const n = data[0];
const start = [], end = [], pay = [], way = [];
for (let i = 0; i < n; i++) {
  start.push(data[2 + 4 * i]);
  end.push(data[3 + 4 * i]);
  pay.push(data[4 + 4 * i]);
  way.push(data[5 + 4 * i]);
}
console.log(String(bestPay(n, data[1], start, end, pay, way)));
