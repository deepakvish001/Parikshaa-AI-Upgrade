const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// house[i] is the house of bill i + 1; rules holds [u, v]. Return [days, first] or null.
function planSittings(k, house, rules) {
  const n = house.length;
  const after = [];
  for (let b = 0; b < n; b++) after.push([]);
  const waiting = new Int32Array(n);
  for (const [u, v] of rules) {
    after[u - 1].push(v - 1);
    waiting[v - 1]++;
  }
  const order = [];
  for (let b = 0; b < n; b++) if (waiting[b] === 0) order.push(b);
  for (let i = 0; i < order.length; i++) {
    for (const v of after[order[i]]) if (--waiting[v] === 0) order.push(v);
  }
  if (order.length < n) return null;
  let best = null;
  for (let first = 1; first <= k; first++) {
    const day = new Int32Array(n);
    let last = 0;
    for (const u of order) {
      const ready = day[u];
      day[u] = ready + ((((house[u] - first - ready) % k) + k) % k);
      last = Math.max(last, day[u]);
      for (const v of after[u]) day[v] = Math.max(day[v], day[u]);
    }
    if (best === null || last + 1 < best[0]) best = [last + 1, first];
  }
  return best;
}

const [n, m, k] = data;
const house = data.slice(3, 3 + n);
const rules = [];
for (let i = 3 + n; i < data.length; i += 2) rules.push([data[i], data[i + 1]]);
const answer = planSittings(k, house, rules);
console.log(answer === null ? "-1" : answer.join(" "));
