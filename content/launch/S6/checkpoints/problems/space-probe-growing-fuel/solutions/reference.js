const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function rootOf(par, x) {
  while (par[x] !== x) {
    par[x] = par[par[x]];
    x = par[x];
  }
  return x;
}

// f[i] is the fuel of planet i (index 0 unused); lanes are [u, v, d]; missions are [s, p].
function finalFuel(f, lanes, missions) {
  const n = f.length - 1;
  const all = 2 * n + 1;
  let size = n + 1;
  const par = Array.from({ length: all }, (_, i) => i);
  const up = par.slice();
  const total = new Array(all).fill(0);
  const gate = new Array(all).fill(Infinity);
  for (let i = 1; i <= n; i++) total[i] = f[i];
  lanes.sort((a, b) => a[2] - b[2]);
  for (const [u, v, d] of lanes) {
    const a = rootOf(par, u);
    const b = rootOf(par, v);
    if (a === b) continue;
    total[size] = total[a] + total[b];
    for (const c of [a, b]) {
      par[c] = size;
      up[c] = size;
      gate[c] = d;
    }
    size++;
  }
  const jumps = [up.slice(0, size)];
  const worst = [jumps[0].map((_, x) => gate[x] - total[x])];
  for (let k = 0; k < 15; k++) {
    const a = jumps[k];
    const b = worst[k];
    jumps.push(a.map((y) => a[y]));
    worst.push(b.map((v, x) => Math.max(v, b[a[x]])));
  }
  return missions.map(([s, p]) => {
    let x = s;
    for (let k = 15; k >= 0; k--) if (worst[k][x] <= p) x = jumps[k][x];
    return p + total[x];
  });
}

const [n, m, q] = data;
const f = [0, ...data.slice(3, 3 + n)];
let at = 3 + n;
const lanes = [];
for (let i = 0; i < m; i++, at += 3) lanes.push(data.slice(at, at + 3));
const missions = [];
for (let i = 0; i < q; i++, at += 2) missions.push(data.slice(at, at + 2));
console.log(finalFuel(f, lanes, missions).join("\n"));
