const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// nxt[i] and cost[i] belong to tower i (index 0 is unused).
function cheapestStaff(n, nxt, cost) {
  const waiting = new Array(n + 1).fill(0), ready = [];
  for (let i = 1; i <= n; i++) waiting[nxt[i]]++;
  const own = cost.map((c) => [c, 0, 0]);
  for (let i = 1; i <= n; i++) if (!waiting[i]) ready.push(i);
  for (let k = 0; k < ready.length; k++) {
    const u = ready[k], p = nxt[u];
    const [a, b, c] = own[u];
    own[p][0] += Math.min(a, b);
    own[p][1] += Math.min(a, c);
    own[p][2] += a;
    if (--waiting[p] === 0) ready.push(p);
  }
  let total = 0;
  for (let start = 1; start <= n; start++) {
    if (!waiting[start]) continue;
    const loop = [];
    for (let x = start; waiting[x]; x = nxt[x]) {
      waiting[x] = 0;
      loop.push(x);
    }
    const first = own[loop[0]];
    let best = loop.length === 1 ? first[0] : Infinity;
    if (loop.length > 1) {
      for (let s = 0; s < 3; s++) {
        let [a, b, c] = own[loop[loop.length - 1]];
        if (s !== 0) b = Infinity;
        if (s !== 1) c = Infinity;
        for (let i = loop.length - 2; i > 0; i--) {
          const f = own[loop[i]];
          [a, b, c] = [f[0] + Math.min(a, b, c), f[1] + a, f[2] + b];
        }
        const tail = s === 0 ? Math.min(a, b, c) : s === 1 ? a : b;
        best = Math.min(best, first[s] + tail);
      }
    }
    total += best;
  }
  return total;
}

const n = data[0];
console.log(String(cheapestStaff(n, [0, ...data.slice(1, 1 + n)], [0, ...data.slice(1 + n, 1 + 2 * n)])));
