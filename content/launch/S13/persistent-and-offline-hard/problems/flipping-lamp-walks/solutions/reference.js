const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// tunnels[d - 1] = [u, v] of day d, miners[j] = [a, b]. Return the answers.
function lampDays(n, tunnels, miners) {
  const m = tunnels.length;
  const q = miners.length;
  const lo = new Array(q).fill(1);
  const hi = new Array(q).fill(m + 1); // day m + 1 means never
  const up = new Int32Array(n + 1);
  const side = new Int32Array(n + 1);
  const many = new Int32Array(n + 1);
  const odd = new Int32Array(n + 1);
  const head = new Int32Array(m + 1);
  const link = new Int32Array(q);
  while (true) {
    let busy = false;
    head.fill(-1);
    for (let j = 0; j < q; j++) {
      if (lo[j] < hi[j]) {
        const mid = (lo[j] + hi[j]) >> 1;
        link[j] = head[mid];
        head[mid] = j;
        busy = true;
      }
    }
    if (!busy) break;
    for (let i = 0; i <= n; i++) up[i] = i;
    side.fill(0);
    odd.fill(0);
    many.fill(1);
    for (let day = 1; day <= m; day++) {
      let [u, v] = tunnels[day - 1];
      let p = 1;
      for (; up[u] !== u; u = up[u]) p ^= side[u];
      for (; up[v] !== v; v = up[v]) p ^= side[v];
      if (u === v) {
        if (p === 1) odd[u] = 1;
      } else {
        if (many[u] > many[v]) [u, v] = [v, u];
        up[u] = v;
        side[u] = p;
        many[v] += many[u];
        if (odd[u]) odd[v] = 1;
      }
      for (let j = head[day]; j >= 0; j = link[j]) {
        let [a, b] = miners[j];
        p = 0;
        for (; up[a] !== a; a = up[a]) p ^= side[a];
        for (; up[b] !== b; b = up[b]) p ^= side[b];
        if (a === b && (p === 1 || odd[a])) hi[j] = day;
        else lo[j] = day + 1;
      }
    }
  }
  return lo.map((day) => (day <= m ? day : -1));
}

const [n, m, q] = data;
const tunnels = [];
const miners = [];
let at = 3;
for (let i = 0; i < m; i++, at += 2) tunnels.push([data[at], data[at + 1]]);
for (let j = 0; j < q; j++, at += 2) miners.push([data[at], data[at + 1]]);
console.log(lampDays(n, tunnels, miners).join("\n"));
