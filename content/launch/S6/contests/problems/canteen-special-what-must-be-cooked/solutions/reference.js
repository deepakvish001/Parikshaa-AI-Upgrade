const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// times[i - 1] is for item i. needs is a list of [a, b]. Return [one cook, enough cooks].
function cookTime(times, needs, ready, s) {
  const n = times.length;
  const near = Array.from({ length: n + 1 }, () => []);
  for (const [a, b] of needs) near[a].push(b);
  const finish = new Array(n + 1).fill(-1);
  for (const v of ready) finish[v] = 0;
  let total = 0;
  const todo = [s];
  while (todo.length) {
    const code = todo.pop();
    const v = Math.abs(code);
    if (finish[v] >= 0) continue;
    if (code < 0) {
      let latest = 0;
      for (const u of near[v]) latest = Math.max(latest, finish[u]);
      total += times[v - 1];
      finish[v] = latest + times[v - 1];
    } else {
      todo.push(-v);
      for (const u of near[v]) if (finish[u] < 0) todo.push(u);
    }
  }
  return [total, finish[s]];
}

const [n, m, k, s] = data;
const at = 4 + n;
const needs = [];
for (let i = 0; i < m; i++) needs.push([data[at + 2 * i], data[at + 2 * i + 1]]);
console.log(cookTime(data.slice(4, at), needs, data.slice(at + 2 * m, at + 2 * m + k), s).join(" "));
