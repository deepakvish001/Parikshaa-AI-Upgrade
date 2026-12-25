const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// knots[i] is [x, y]. Return the best distance.
function widestCut(knots) {
  const n = knots.length;
  const angles = new Float64Array(n), far = new Float64Array(n);
  const starts = new Float64Array(n), ends = new Float64Array(n);
  let low = 0, high = 1e9;
  for (let i = 0; i < n; i++) {
    let angle = Math.atan2(knots[i][1], knots[i][0]);
    if (angle < 0) angle += Math.PI;
    if (angle >= Math.PI) angle -= Math.PI;
    angles[i] = angle;
    far[i] = Math.hypot(knots[i][0], knots[i][1]);
    high = Math.min(high, far[i]);
  }
  for (let step = 0; step < 45; step++) {
    const d = (low + high) / 2;
    let reach = 0;
    for (let i = 0; i < n; i++) {
      const half = Math.asin(Math.min(1, d / far[i]));
      let start = angles[i] - half;
      if (start < 0) start += Math.PI;
      starts[i] = start;
      ends[i] = start + 2 * half;
      reach = Math.max(reach, ends[i] - Math.PI);
    }
    // sorted apart: there is a hole before the i-th start when the (i-1)-th end is before it
    starts.sort();
    ends.sort();
    let open = false;
    for (let i = 0; i < n; i++)
      if (starts[i] > reach && (i === 0 || starts[i] > ends[i - 1])) {
        open = true;
        break;
      }
    if (open || Math.max(reach, ends[n - 1]) < Math.PI) low = d;
    else high = d;
  }
  return low;
}

const knots = [];
for (let i = 0; i < data[0]; i++) knots.push([data[1 + 2 * i], data[2 + 2 * i]]);
console.log(widestCut(knots).toFixed(9));
