const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function angleKey(u, v) {
  const part = u / (Math.abs(u) + Math.abs(v));
  return v > 0 || (v === 0 && u < 0) ? 1 - part : 3 + part;
}

// points[i] is [x, y, w]. Return the largest total seen.
function bestView(points) {
  let current = 0;
  let best = -Infinity;
  const events = [];
  for (const [x, y, w] of points) {
    if (x > 0 || (x === 0 && y > 0)) current += w;
    events.push([angleKey(y, -x), 1, w]);
    events.push([angleKey(-y, x), 0, -w]);
  }
  events.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  for (let i = 0; i < events.length; i++) {
    current += events[i][2];
    const next = events[i + 1];
    if (!next || next[0] !== events[i][0] || next[1] !== events[i][1]) best = Math.max(best, current);
  }
  return best;
}

const points = [];
for (let i = 1; i + 2 < data.length; i += 3) points.push([data[i], data[i + 1], data[i + 2]]);
console.log(bestView(points));
