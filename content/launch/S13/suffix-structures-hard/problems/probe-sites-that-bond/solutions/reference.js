const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// State 0 is the empty pattern. ends[i]: state of the prefix ending at i. order: states by length.
function buildSam(s) {
  const n = s.length;
  const nxt = new Int32Array((2 * n + 2) * 26);
  const len = new Int32Array(2 * n + 2);
  const link = new Int32Array(2 * n + 2);
  const ends = new Int32Array(n);
  let states = 1;
  let last = 0;
  link[0] = -1;
  for (let i = 0; i < n; i++) {
    const c = s.charCodeAt(i) - 97;
    const cur = states++;
    let p = last;
    len[cur] = i + 1;
    while (p >= 0 && nxt[p * 26 + c] === 0) {
      nxt[p * 26 + c] = cur;
      p = link[p];
    }
    if (p >= 0) {
      const q = nxt[p * 26 + c];
      if (len[q] === len[p] + 1) {
        link[cur] = q;
      } else {
        const clone = states++;
        len[clone] = len[p] + 1;
        link[clone] = link[q];
        nxt.copyWithin(clone * 26, q * 26, q * 26 + 26);
        while (p >= 0 && nxt[p * 26 + c] === q) {
          nxt[p * 26 + c] = clone;
          p = link[p];
        }
        link[q] = clone;
        link[cur] = clone;
      }
    }
    ends[i] = cur;
    last = cur;
  }
  const start = new Int32Array(n + 2);
  for (let v = 0; v < states; v++) start[len[v] + 1]++;
  for (let i = 1; i <= n + 1; i++) start[i] += start[i - 1];
  const order = new Int32Array(states);
  for (let v = 0; v < states; v++) order[start[len[v]]++] = v;
  return { states, nxt, len, link, ends, order };
}

// a[i] is the probe length of the site at s[i]. Return the number of pairs.
function bondingPairs(s, a) {
  const n = s.length;
  const { states: m, len, link, ends, order } = buildSam([...s].reverse().join(""));
  const probe = new Int32Array(m);
  const weight = new Int32Array(m);
  for (let j = 0; j < n; j++) {
    probe[ends[j]] = a[n - 1 - j];
    weight[ends[j]] = 1;
  }
  const free = weight.slice();
  for (let i = m - 1; i > 0; i--) weight[link[order[i]]] += weight[order[i]];
  const heavy = new Int32Array(m);
  const start = new Int32Array(m);
  const head = new Int32Array(m);
  const sib = new Int32Array(m);
  const line = new Int32Array(n);
  for (let i = 1; i < m; i++) {
    const v = order[i];
    const up = link[v];
    sib[v] = head[up];
    head[up] = v;
    if (!heavy[up] || weight[v] > weight[heavy[up]]) heavy[up] = v;
    start[v] = free[up];
    free[up] += weight[v];
    free[v] += start[v];
    if (probe[v]) line[start[v]] = probe[v];
  }
  const tree = new Int32Array(n + 1);
  const stored = new Int32Array(n);
  let held = 0;
  let pairs = 0;
  const add = (x, delta) => {
    for (; x <= n; x += x & -x) tree[x] += delta;
  };
  const join = (from, to, depth) => {
    for (let i = from; i < to; i++) {
      for (let at = Math.max(0, depth - line[i]); at; at &= at - 1) pairs += tree[at];
    }
    for (let i = from; i < to; i++) {
      if (line[i] < depth) {
        add(line[i], 1);
        stored[held++] = line[i];
      }
    }
  };
  for (let i = 1; i < m; i++) {
    const top = order[i];
    if (link[top] && heavy[link[top]] === top) continue;
    const path = [];
    for (let v = top; v; v = heavy[v]) path.push(v);
    held = 0;
    while (path.length) {
      const v = path.pop();
      if (probe[v]) join(start[v], start[v] + 1, len[v]);
      for (let c = head[v]; c; c = sib[c]) {
        if (c !== heavy[v]) join(start[c], start[c] + weight[c], len[v]);
      }
    }
    for (let k = 0; k < held; k++) add(stored[k], -1);
  }
  return pairs;
}

console.log(bondingPairs(data[1], data.slice(2).map(Number)));
