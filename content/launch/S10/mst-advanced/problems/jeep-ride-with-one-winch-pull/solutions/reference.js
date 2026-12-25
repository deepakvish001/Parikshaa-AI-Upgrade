const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the smallest engine strength of every trip, -1 when impossible.
function winchStrength(n, m, q, u, v, w, a, b) {
  const dsu = [], head = [], tail = [], nxt = [], after = [];
  for (let t = 0; t <= n; t++) {
    dsu.push(t);
    head.push(t);
    tail.push(t);
    nxt.push(0);
    after.push(2e9);
  }
  const find = (t) => {
    while (dsu[t] !== t) t = dsu[t] = dsu[dsu[t]];
    return t;
  };
  const join = (p, r, weight) => {
    after[tail[p]] = weight;
    nxt[tail[p]] = head[r];
    tail[p] = tail[r];
    dsu[r] = p;
  };
  const roads = [...Array(m).keys()].sort((i, j) => w[i] - w[j]);
  for (const i of roads) {
    const p = find(u[i]), r = find(v[i]);
    if (p !== r) join(p, r, w[i]);
  }
  const first = find(1);
  for (let t = 1; t <= n; t++) if (find(t) === t && t !== first) join(first, t, 2e9);
  const pos = new Int32Array(n + 1), order = [];
  for (let t = head[first]; t; t = nxt[t]) {
    pos[t] = order.length;
    order.push(t);
  }
  const table = [order.slice(0, -1).map((t) => after[t])];
  for (let step = 1; 2 * step <= n - 1; step *= 2) {
    const row = table[table.length - 1];
    const up = new Array(row.length - step);
    for (let i = 0; i < up.length; i++) up[i] = Math.max(row[i], row[i + step]);
    table.push(up);
  }
  let base = 1;
  while (base < n) base *= 2;
  const lists = Array.from({ length: 2 * base }, () => []);
  for (let i = 0; i < m; i++) {
    lists[base + pos[u[i]]].push(pos[v[i]]);
    lists[base + pos[v[i]]].push(pos[u[i]]);
  }
  const tree = new Array(2 * base);
  for (let k = 2 * base - 1; k > 0; k--) {
    tree[k] = Int32Array.from(k < base ? [...tree[2 * k], ...tree[2 * k + 1]] : lists[k]).sort();
  }
  const block = (p, s) => {
    let left = p, right = p;
    for (let k = table.length - 1; k >= 0; k--) {
      const size = 1 << k;
      if (left >= size && table[k][left - size] <= s) left -= size;
      if (right < table[k].length && table[k][right] <= s) right += size;
    }
    return [left, right];
  };
  const hit = (k, l2, r2) => {
    const row = tree[k];
    let lo = 0, hi = row.length;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (row[mid] < l2) lo = mid + 1;
      else hi = mid;
    }
    return lo < row.length && row[lo] <= r2;
  };
  const possible = (pa, pb, s) => {
    const [l1, r1] = block(pa, s);
    if (l1 <= pb && pb <= r1) return true;
    const [l2, r2] = block(pb, s);
    for (let lo = l1 + base, hi = r1 + base + 1; lo < hi; lo >>= 1, hi >>= 1) {
      if (lo & 1) {
        if (hit(lo, l2, r2)) return true;
        lo++;
      }
      if (hi & 1) {
        if (hit(--hi, l2, r2)) return true;
      }
    }
    return false;
  };
  const out = [];
  for (let j = 0; j < q; j++) {
    const pa = pos[a[j]], pb = pos[b[j]];
    let answer = -1;
    if (possible(pa, pb, 0)) answer = 0;
    else if (m && possible(pa, pb, w[roads[m - 1]])) {
      let lo = 0, hi = m - 1;
      while (lo < hi) {
        const mid = (lo + hi) >> 1;
        if (possible(pa, pb, w[roads[mid]])) hi = mid;
        else lo = mid + 1;
      }
      answer = w[roads[lo]];
    }
    out.push(answer);
  }
  return out;
}

const [n, m, q] = data;
const u = [], v = [], w = [], a = [], b = [];
let at = 3;
for (let i = 0; i < m; i++, at += 3) {
  u.push(data[at]);
  v.push(data[at + 1]);
  w.push(data[at + 2]);
}
for (let j = 0; j < q; j++, at += 2) {
  a.push(data[at]);
  b.push(data[at + 1]);
}
console.log(winchStrength(n, m, q, u, v, w, a, b).join("\n"));
