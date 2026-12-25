const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Rule i: job from[i] before job to[i]. Return the certain jobs by day, or null if there is no order.
function certainJobs(n, from, to) {
  const m = from.length;
  const after = Array.from({ length: n + 1 }, () => []);
  const waiting = new Int32Array(n + 1);
  for (let i = 0; i < m; i++) {
    after[from[i]].push(to[i]);
    waiting[to[i]]++;
  }
  const order = [];
  for (let job = 1; job <= n; job++) if (!waiting[job]) order.push(job);
  for (let i = 0; i < order.length; i++)
    for (const nxt of after[order[i]]) if (--waiting[nxt] === 0) order.push(nxt);
  if (order.length < n) return null;
  const place = new Int32Array(n + 1);
  for (let i = 0; i < n; i++) place[order[i]] = i;
  const last = new Int32Array(n).fill(-1), first = new Int32Array(n).fill(n), low = new Int32Array(n + 1);
  for (let e = 0; e < m; e++) {
    const i = place[from[e]], j = place[to[e]];
    last[j] = Math.max(last[j], i);
    first[i] = Math.min(first[i], j);
  }
  low[n] = n;
  for (let i = n - 1; i >= 0; i--) low[i] = Math.min(low[i + 1], last[i]);
  const found = [];
  let reach = -1;
  for (let i = 0; i < n; i++) {
    if (reach <= i && low[i + 1] >= i) found.push(order[i]);
    reach = Math.max(reach, first[i]);
  }
  return found;
}

const [n, m] = data;
const from = [], to = [];
for (let i = 0; i < m; i++) {
  from.push(data[2 + 2 * i]);
  to.push(data[3 + 2 * i]);
}
const found = certainJobs(n, from, to);
if (found === null) console.log(-1);
else {
  console.log(found.length);
  if (found.length) console.log(found.join(" "));
}
