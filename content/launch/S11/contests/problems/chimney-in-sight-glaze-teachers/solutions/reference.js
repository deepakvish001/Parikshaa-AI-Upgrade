const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function lessonCosts(h, s, t) {
  const n = h.length;
  const xs = [...new Set(t.slice(1))].sort((a, b) => a - b);
  const size = xs.length;
  const inf = Infinity;
  const slope = new Array(4 * size + 4).fill(0);
  const base = new Array(4 * size + 4).fill(inf);
  const history = [];
  const stack = [];
  const cost = new Array(n).fill(0);
  for (let i = 0; i < n; i++) {
    if (i) {
      const x = t[i];
      let node = 1, lo = 0, hi = size - 1, best = inf;
      while (true) {
        best = Math.min(best, slope[node] * x + base[node]);
        if (lo === hi) break;
        const mid = (lo + hi) >> 1;
        if (x <= xs[mid]) { node = 2 * node; hi = mid; }
        else { node = 2 * node + 1; lo = mid + 1; }
      }
      cost[i] = best;
    }
    while (stack.length && h[stack[stack.length - 1][0]] <= h[i]) {
      const mark = stack.pop()[1];
      while (history.length > mark) {
        const [node, m, b] = history.pop();
        slope[node] = m;
        base[node] = b;
      }
    }
    stack.push([i, history.length]);  // viz: push
    if (!size) continue;
    let m = s[i], b = cost[i], node = 1, lo = 0, hi = size - 1;
    while (true) {
      const mid = (lo + hi) >> 1;
      if (m * xs[mid] + b < slope[node] * xs[mid] + base[node]) {
        history.push([node, slope[node], base[node]]);
        const pm = slope[node], pb = base[node];
        slope[node] = m;
        base[node] = b;
        m = pm;
        b = pb;
      }
      if (lo === hi) break;
      if (m * xs[lo] + b < slope[node] * xs[lo] + base[node]) { node = 2 * node; hi = mid; }
      else if (m * xs[hi] + b < slope[node] * xs[hi] + base[node]) { node = 2 * node + 1; lo = mid + 1; }
      else break;
    }
  }
  return cost;
}

const n = data[0];
console.log(lessonCosts(data.slice(1, n + 1), data.slice(n + 1, 2 * n + 1), data.slice(2 * n + 1, 3 * n + 1)).join(" "));
