const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// film i has score s[i - 1]; b[j] can follow a[j]. Return [best value, number of plans mod 1000000007].
function bestPlans(s, a, b) {
  const mod = 1000000007;
  const n = s.length;
  const out = Array.from({ length: n + 1 }, () => []);
  const waiting = new Array(n + 1).fill(0);
  for (let i = 0; i < a.length; i++) {
    out[a[i]].push(b[i]);
    waiting[b[i]]++;
  }
  const before = new Array(n + 1).fill(0);
  const ways = new Array(n + 1).fill(1);
  const order = [];
  for (let u = 1; u <= n; u++) if (waiting[u] === 0) order.push(u);
  for (let at = 0; at < order.length; at++) {
    const u = order[at];
    const total = before[u] + s[u - 1];
    for (const v of out[u]) {
      if (total > before[v]) {
        before[v] = total;
        ways[v] = ways[u];
      } else if (total === before[v]) {
        ways[v] = (ways[v] + ways[u]) % mod;
      }
      if (--waiting[v] === 0) order.push(v);
    }
  }
  let best = -Infinity;
  let count = 0;
  for (let u = 1; u <= n; u++) best = Math.max(best, before[u] + s[u - 1]);
  for (let u = 1; u <= n; u++) if (before[u] + s[u - 1] === best) count = (count + ways[u]) % mod;
  return [best, count];
}

const n = data[0];
const m = data[1];
const s = data.slice(2, 2 + n);
const a = [];
const b = [];
for (let i = 0; i < m; i++) {
  a.push(data[2 + n + 2 * i]);
  b.push(data[3 + n + 2 * i]);
}
console.log(bestPlans(s, a, b).join(" "));
