const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the smallest length, or -1.
function shortestSpan(mainTimes, feature, x, y) {
  const events = [...mainTimes.map((t) => [t, 0]), ...feature.map((t) => [t, 1])];
  events.sort((p, q) => p[0] - q[0] || p[1] - q[1]);
  const have = [0, 0];
  let left = 0, best = -1;
  for (const [time, branch] of events) {
    have[branch]++;
    while (have[0] >= x && have[1] >= y) {
      const span = time - events[left][0];
      if (best < 0 || span < best) best = span;
      have[events[left][1]]--;
      left++;
    }
  }
  return best;
}

const [n, m, x, y] = data;
console.log(shortestSpan(data.slice(4, 4 + n), data.slice(4 + n), x, y));
