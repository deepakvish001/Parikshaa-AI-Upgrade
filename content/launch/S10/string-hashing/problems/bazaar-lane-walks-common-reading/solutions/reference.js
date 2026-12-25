const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const MOD = 2147483647;

function mulMod(a, b) {
  return (((a * (b >>> 16)) % MOD) * 65536 + a * (b & 65535)) % MOD;
}

// parent[i] is the upper neighbour of corner i (parent[1] = 0). asks holds [a, b, c, d].
function commonReading(n, letters, parent, asks) {
  const base = 1000003 + Math.floor(Math.random() * 100000000);
  let inverse = 1;
  for (let e = MOD - 2, rest = base; e > 0; e = Math.floor(e / 2), rest = mulMod(rest, rest))
    if (e % 2 === 1) inverse = mulMod(inverse, rest);
  const zeros = () => new Array(n + 1).fill(0);
  const depth = zeros(), up = zeros(), down = zeros(), heavy = zeros();
  const head = zeros(), start = zeros(), order = zeros(), length = zeros();
  const size = new Array(n + 1).fill(1);
  const power = new Array(n + 1).fill(1), ipower = new Array(n + 1).fill(1);
  for (let i = 1; i <= n; i++) {
    power[i] = mulMod(power[i - 1], base);
    ipower[i] = mulMod(ipower[i - 1], inverse);
  }
  for (let v = 1; v <= n; v++) {
    const p = parent[v], c = letters.charCodeAt(v - 1) - 96;
    depth[v] = p ? depth[p] + 1 : 0;
    up[v] = (up[p] + mulMod(c, power[depth[v]])) % MOD;
    down[v] = (mulMod(down[p], base) + c) % MOD;
  }
  for (let v = n; v > 1; v--) {
    const p = parent[v];
    size[p] += size[v];
    if (!heavy[p] || size[v] > size[heavy[p]]) heavy[p] = v;
  }
  for (let v = 1; v <= n; v++) {
    head[v] = v > 1 && heavy[parent[v]] === v ? head[parent[v]] : v;
    length[head[v]]++;
  }
  for (let v = 1, used = 0; v <= n; v++)
    if (head[v] === v) {
      start[v] = used;
      used += length[v];
    }
  for (let v = 1; v <= n; v++) order[start[head[v]] + depth[v] - depth[head[v]]] = v;
  const lift = (v, d) => {
    while (depth[head[v]] > d) v = parent[head[v]];
    return order[start[head[v]] + d - depth[head[v]]];
  };
  const upPart = (a, w) => mulMod((up[a] - up[parent[w]] + MOD) % MOD, ipower[depth[w]]);
  const split = (a, b) => {
    let x = a, y = b;
    while (head[x] !== head[y]) {
      if (depth[head[x]] > depth[head[y]]) x = parent[head[x]];
      else y = parent[head[y]];
    }
    const top = depth[x] < depth[y] ? x : y;
    const first = depth[a] - depth[top] + 1;
    return { a, b, top, first, length: first + depth[b] - depth[top], full: upPart(a, top) };
  };
  const prefix = (s, m) => {
    if (m <= s.first) return upPart(s.a, lift(s.a, depth[s.a] - m + 1));
    const k = m - s.first;
    const x = lift(s.b, depth[s.top] + k);
    const tail = (down[x] - mulMod(down[s.top], power[k]) + MOD) % MOD;
    return (mulMod(s.full, power[k]) + tail) % MOD;
  };
  return asks.map(([a, b, c, d]) => {
    const one = split(a, b), two = split(c, d);
    let low = 0, high = Math.min(one.length, two.length);
    while (low < high) {
      const mid = (low + high + 1) >> 1;
      if (prefix(one, mid) === prefix(two, mid)) low = mid;
      else high = mid - 1;
    }
    return low;
  });
}

const n = Number(data[0]);
const q = Number(data[1]);
const parent = [0, 0, ...data.slice(3, n + 2).map(Number)];
const asks = [];
for (let i = 0; i < q; i++) asks.push(data.slice(n + 2 + 4 * i, n + 6 + 4 * i).map(Number));
console.log(commonReading(n, data[2], parent, asks).join("\n"));
