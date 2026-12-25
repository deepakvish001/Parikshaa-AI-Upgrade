const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function decompose(n, par) {
  const sz = new Int32Array(n + 1).fill(1);
  const heavy = new Int32Array(n + 1);
  const dep = new Int32Array(n + 1);
  const top = new Int32Array(n + 1).fill(1);
  const pos = new Int32Array(n + 1).fill(1);
  const room = new Int32Array(n + 1);
  sz[0] = 0;
  for (let v = n; v > 1; v--) {
    const p = par[v];
    sz[p] += sz[v];
    if (sz[v] > sz[heavy[p]]) heavy[p] = v;
  }
  room[1] = 2 + sz[heavy[1]];
  for (let v = 2; v <= n; v++) {
    const p = par[v];
    dep[v] = dep[p] + 1;
    if (heavy[p] === v) {
      pos[v] = pos[p] + 1;
      top[v] = top[p];
    } else {
      pos[v] = room[p];
      room[p] += sz[v];
      top[v] = v;
    }
    room[v] = pos[v] + 1 + sz[heavy[v]];
  }
  return { par, sz, heavy, dep, top, pos };
}

function meet(h, u, v) {
  while (h.top[u] !== h.top[v]) {
    if (h.dep[h.top[u]] < h.dep[h.top[v]]) [u, v] = [v, u];
    u = h.par[h.top[u]];
  }
  return h.dep[u] < h.dep[v] ? u : v;
}

// parent[i] for i = 2..n. Each query is [1, u, v, s], [2, u, v, 0] or [3, u, 0, 0].
function siltBaskets(n, parent, queries) {
  const h = decompose(n, parent);
  const deep = new Float64Array(n + 1);
  const b1 = new Float64Array(n + 1);
  const b2 = new Float64Array(n + 1);
  const b3 = new Float64Array(n + 1);
  const b4 = new Float64Array(n + 1);
  for (let v = 1; v <= n; v++) deep[h.pos[v]] = h.dep[v];
  for (let p = 1; p <= n; p++) deep[p] += deep[p - 1];
  const put = (i, c, first, k, second) => {
    for (; i <= n; i += i & -i) {
      b1[i] += c;
      b2[i] += first;
      b3[i] += k;
      b4[i] += second;
    }
  };
  const add = (low, high, c, k) => {
    put(low, c, c * low, k, k * deep[low - 1]);
    put(high + 1, -c, -c * (high + 1), -k, -k * deep[high]);
  };
  const total = (p) => {
    let a = 0;
    let b = 0;
    let c = 0;
    let d = 0;
    for (let i = p; i > 0; i &= i - 1) {
      a += b1[i];
      b += b2[i];
      c += b3[i];
      d += b4[i];
    }
    return a * (p + 1) - b + c * deep[p] - d;
  };
  const answers = [];
  for (const [kind, u, v, s] of queries) {
    if (kind === 3) {
      answers.push(total(h.pos[u] + h.sz[u] - 1) - total(h.pos[u] - 1));
      continue;
    }
    let x = u;
    let y = v;
    let meeting;
    const rising = [];
    const falling = [];
    while (h.top[x] !== h.top[y]) {
      if (h.dep[h.top[x]] >= h.dep[h.top[y]]) {
        rising.push([h.pos[h.top[x]], h.pos[x]]);
        x = h.par[h.top[x]];
      } else {
        falling.push([h.pos[h.top[y]], h.pos[y]]);
        y = h.par[h.top[y]];
      }
    }
    if (h.dep[x] >= h.dep[y]) {
      rising.push([h.pos[y], h.pos[x]]);
      meeting = y;
    } else {
      falling.push([h.pos[x] + 1, h.pos[y]]);
      rising.push([h.pos[x], h.pos[x]]);
      meeting = x;
    }
    if (kind === 1) {
      for (const [low, high] of rising) add(low, high, s + h.dep[u], -1);
      for (const [low, high] of falling) add(low, high, s + h.dep[u] - 2 * h.dep[meeting], 1);
    } else {
      let answer = 0;
      for (const [low, high] of rising.concat(falling)) answer += total(high) - total(low - 1);
      answers.push(answer);
    }
  }
  return answers;
}

let at = 0;
const n = data[at++];
const q = data[at++];
const parent = new Int32Array(n + 1);
for (let i = 2; i <= n; i++) parent[i] = data[at++];
const queries = [];
for (let k = 0; k < q; k++) {
  const kind = data[at++];
  const u = data[at++];
  const v = kind < 3 ? data[at++] : 0;
  queries.push([kind, u, v, kind === 1 ? data[at++] : 0]);
}
console.log(siltBaskets(n, parent, queries).join("\n"));
