const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function fewestWalks(n, hall, rules) {
  const adj = Array.from({ length: n }, () => []);
  const waits = new Int32Array(n);
  for (const [a, b] of rules) {
    adj[a - 1].push(b - 1);
    waits[b - 1]++;
  }
  let best = -1;
  for (const first of [1, 2]) {
    const left = waits.slice();
    const ready = [[], [], []];
    for (let i = 0; i < n; i++) if (left[i] === 0) ready[hall[i]].push(i);
    let at = first, walks = 0, done = 0;
    while (ready[1].length || ready[2].length) {
      if (!ready[at].length) {
        at = 3 - at;
        walks++;
      }
      const u = ready[at].pop();
      done++;
      for (const v of adj[u]) if (--left[v] === 0) ready[hall[v]].push(v);
    }
    if (done === n && (best < 0 || walks < best)) best = walks;
  }
  return best;
}

const [n, m] = data;
const hall = data.slice(2, 2 + n);
const rules = [];
for (let i = 0; i < m; i++) rules.push([data[2 + n + 2 * i], data[3 + n + 2 * i]]);
console.log(fewestWalks(n, hall, rules));
