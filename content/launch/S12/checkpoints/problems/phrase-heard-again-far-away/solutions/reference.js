const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// queries holds [i, d] with i counted from 1.
function farEchoes(s, queries) {
  const n = s.length;
  let rk = new Int32Array(n);
  let fresh = new Int32Array(n);
  const order = new Int32Array(n);
  const key = new Float64Array(n);
  for (let i = 0; i < n; i++) {
    rk[i] = s.charCodeAt(i);
    order[i] = i;
  }
  for (let step = 1; ; step *= 2) {
    for (let i = 0; i < n; i++) key[i] = rk[i] * 100001 + (i + step < n ? rk[i + step] + 1 : 0);
    order.sort((a, b) => key[a] - key[b]);
    fresh[order[0]] = 0;
    for (let i = 1; i < n; i++) fresh[order[i]] = fresh[order[i - 1]] + (key[order[i]] !== key[order[i - 1]] ? 1 : 0);
    [rk, fresh] = [fresh, rk];
    if (rk[order[n - 1]] === n - 1) break;
  }
  const first = new Int32Array(n).fill(-1);
  const follow = new Int32Array(n);
  let h = 0;
  for (let p = 0; p < n; p++) {
    if (rk[p] === 0) {
      h = 0;
      continue;
    }
    const other = order[rk[p] - 1];
    while (p + h < n && other + h < n && s[p + h] === s[other + h]) h++;
    follow[rk[p]] = first[h];
    first[h] = rk[p];
    if (h) h--;
  }
  const size = 2 * n - 1;
  const parent = new Int32Array(size).map((_, i) => i);
  const depth = new Int32Array(size);
  const low = new Int32Array(size);
  const high = new Int32Array(size);
  for (let p = 0; p < n; p++) low[rk[p]] = high[rk[p]] = p;
  const head = new Int32Array(n).map((_, i) => i);
  const top = new Int32Array(n).map((_, i) => i);
  const find = (x) => {
    while (head[x] !== x) {
      head[x] = head[head[x]];
      x = head[x];
    }
    return x;
  };
  let node = n;
  for (let common = n - 1; common >= 0; common--) {
    for (let r = first[common]; r >= 0; r = follow[r]) {
      const a = find(r - 1), b = find(r);
      const x = top[a], y = top[b];
      parent[x] = node;
      parent[y] = node;
      depth[node] = common;
      low[node] = Math.min(low[x], low[y]);
      high[node] = Math.max(high[x], high[y]);
      head[b] = a;
      top[a] = node;
      node++;
    }
  }
  const up = [parent];
  for (let bit = 1; (1 << bit) <= size; bit++) {
    const last = up[bit - 1];
    up.push(last.map((v) => last[v]));
  }
  const root = size - 1;
  return queries.map(([at, d]) => {
    const i = at - 1, left = i - d, right = i + d;
    if (low[root] > left && high[root] < right) return 0;
    let v = rk[i];
    for (let bit = up.length - 1; bit >= 0; bit--) {
      const w = up[bit][v];
      if (low[w] > left && high[w] < right) v = w;
    }
    return depth[parent[v]];
  });
}

const q = Number(data[1]);
const queries = [];
for (let t = 0; t < q; t++) queries.push([Number(data[2 + 2 * t]), Number(data[3 + 2 * t])]);
console.log(farEchoes(data[0], queries).join("\n"));
