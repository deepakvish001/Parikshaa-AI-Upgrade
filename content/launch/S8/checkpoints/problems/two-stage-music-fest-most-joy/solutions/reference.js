const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function upTo(ends, limit) {
  let lo = 0, hi = ends.length;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (ends[mid] <= limit) lo = mid + 1;
    else hi = mid;
  }
  return lo;
}

// Each show is [stage, start, end, joy]. Return the largest total joy.
function bestJoy(shows, w) {
  shows.sort((a, b) => a[2] - b[2]);
  const ends = [[], []];
  const top = [[0], [0]];
  for (const [stage, start, end, joy] of shows) {
    const mine = stage - 1;
    const same = top[mine][upTo(ends[mine], start)];
    const other = top[1 - mine][upTo(ends[1 - mine], start - w)];
    const total = joy + Math.max(same, other);
    ends[mine].push(end);
    top[mine].push(Math.max(top[mine][top[mine].length - 1], total));
  }
  return Math.max(top[0][top[0].length - 1], top[1][top[1].length - 1]);
}

const [n, w] = data;
const shows = [];
for (let i = 0; i < n; i++) shows.push(data.slice(2 + 4 * i, 6 + 4 * i));
console.log(bestJoy(shows, w));
