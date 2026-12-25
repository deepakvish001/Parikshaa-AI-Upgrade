const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// par and len are indexed 1..n and used from 2. Return n times for starts 1..n.
function warningTimes(n, par, len) {
  const values = Array.from({ length: n + 1 }, () => []);
  const largerFirst = (a, b) => b[0] - a[0];
  for (let v = n; v >= 2; v--) {
    values[v].sort(largerFirst);
    let best = 0;
    values[v].forEach(([x], i) => (best = Math.max(best, x + i + 1)));
    values[par[v]].push([len[v] + best, v]);
  }
  const above = new Array(n + 1).fill(0), answer = new Array(n).fill(0);
  for (let v = 1; v <= n; v++) {
    const items = values[v];
    if (v > 1) items.push([above[v], 0]);
    items.sort(largerFirst);
    const m = items.length;
    const after = new Array(m + 1).fill(0);
    for (let i = m - 1; i >= 0; i--) after[i] = Math.max(after[i + 1], items[i][0] + i + 1);
    answer[v - 1] = after[0];
    let before = 0;
    for (let i = 0; i < m; i++) {
      const [x, child] = items[i];
      if (child) above[child] = len[child] + Math.max(before, after[i + 1] - 1);
      before = Math.max(before, x + i + 1);
    }
  }
  return answer;
}

const n = data[0];
const par = [0, 0, ...data.slice(1, n)];
const len = [0, 0, ...data.slice(n, 2 * n - 1)];
console.log(warningTimes(n, par, len).join(" "));
