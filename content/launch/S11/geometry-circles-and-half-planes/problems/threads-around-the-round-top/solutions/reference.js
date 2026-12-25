const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function place(a, v, above) {
  let low = 0, high = a.length;
  while (low < high) {
    const mid = (low + high) >> 1;
    if (a[mid] < v || (above && a[mid] === v)) low = mid + 1;
    else high = mid;
  }
  return low;
}

// nails[i] is [x, y]. Return the number of pairs.
function countThreads(R, nails) {
  const turn = 2 * Math.PI, eps = 1e-11;
  const n = nails.length;
  const from = new Float64Array(n), to = new Float64Array(n), around = new Float64Array(3 * n);
  for (let i = 0; i < n; i++) {
    const half = Math.acos(R / Math.hypot(nails[i][0], nails[i][1]));
    let start = Math.atan2(nails[i][1], nails[i][0]) - half;
    while (start < 0) start += turn;
    from[i] = start;
    to[i] = start + 2 * half;
  }
  const starts = from.slice().sort();
  for (let i = 0; i < n; i++) {
    around[i] = starts[i] - turn;
    around[n + i] = starts[i];
    around[2 * n + i] = starts[i] + turn;
  }
  let inside = 0, equal = 0;
  for (let i = 0; i < n; i++) {
    const first = place(around, from[i] - eps, false);
    inside += place(around, to[i] + eps, true) - first - 1;
    equal += place(around, from[i] + eps, true) - first - 1;
  }
  return inside - equal / 2;
}

const nails = [];
for (let i = 0; i < data[0]; i++) nails.push([data[2 + 2 * i], data[3 + 2 * i]]);
console.log(String(countThreads(data[1], nails)));
