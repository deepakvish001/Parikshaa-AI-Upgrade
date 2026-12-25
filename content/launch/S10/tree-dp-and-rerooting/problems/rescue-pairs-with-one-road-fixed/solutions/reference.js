const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Road i joins u[i] and v[i], strength w[i]. Return n - 1 answers.
function bestWithRoad(n, u, v, w) {
  const near = Array.from({ length: n + 1 }, () => []);
  for (let i = 0; i < n - 1; i++) {
    near[u[i]].push(i);
    near[v[i]].push(i);
  }
  const par = new Int32Array(n + 1), road = new Int32Array(n + 1), order = [1];
  for (let k = 0; k < order.length; k++) {
    const x = order[k];
    for (const i of near[x]) {
      const y = u[i] === x ? v[i] : u[i];
      if (y !== par[x]) {
        par[y] = x;
        road[y] = i;
        order.push(y);
      }
    }
  }
  const zero = () => new Array(n + 1).fill(0);
  const free = zero(), full = zero(), top = zero(), second = zero(), gain = zero();
  for (let k = n - 1; k > 0; k--) {
    const x = order[k], p = par[x];
    full[x] = free[x] + top[x];
    gain[x] = w[road[x]] + free[x] - full[x];
    free[p] += full[x];
    if (gain[x] > top[p]) {
      second[p] = top[p];
      top[p] = gain[x];
    } else if (gain[x] > second[p]) {
      second[p] = gain[x];
    }
  }
  const above = zero(), aboveGain = zero(), answers = new Array(n - 1).fill(0);
  for (let k = 1; k < n; k++) {
    const x = order[k], p = par[x];
    const rest = free[p] + above[p] - full[x];
    const other = gain[x] === top[p] ? second[p] : top[p];
    above[x] = rest + Math.max(other, aboveGain[p]);
    aboveGain[x] = w[road[x]] + rest - above[x];
    answers[road[x]] = w[road[x]] + free[x] + rest;
  }
  return answers;
}

const n = data[0];
const u = [], v = [], w = [];
for (let i = 1; i < data.length; i += 3) {
  u.push(data[i]);
  v.push(data[i + 1]);
  w.push(data[i + 2]);
}
console.log(bestWithRoad(n, u, v, w).join(" "));
