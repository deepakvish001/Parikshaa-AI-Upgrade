const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// v[1..n] are the vibrations, queries holds [l, r, x]. Return one answer a query.
function calmWindows(n, v, queries) {
  const parent = new Int32Array(n + 1);
  const first = new Int32Array(n + 1);
  const last = new Int32Array(n + 1);
  const calm = new Uint8Array(n + 2);
  const tree = new Array(n + 1).fill(0);
  const order = [];
  for (let i = 1; i <= n; i++) {
    parent[i] = i;
    order.push(i);
  }
  order.sort((a, b) => v[a] - v[b]);
  const by = queries.map((_, k) => k).sort((a, b) => queries[a][2] - queries[b][2]);
  const root = (i) => {
    while (parent[i] !== i) i = parent[i] = parent[parent[i]];
    return i;
  };
  const add = (i, delta) => {
    for (; i <= n; i += i & -i) tree[i] += delta;
  };
  const upto = (i) => {
    let s = 0;
    for (; i > 0; i &= i - 1) s += tree[i];
    return s;
  };
  const windows = (m) => (m * (m + 1)) / 2;
  const answer = new Array(queries.length).fill(0);
  let done = 0;
  for (const k of by) {
    const [l, r, x] = queries[k];
    while (done < n && v[order[done]] <= x) {
      const i = order[done++];
      calm[i] = 1;
      let lo = i;
      let hi = i;
      for (const j of [i - 1, i + 1]) {
        if (!calm[j]) continue;
        const t = root(j);
        add(first[t], -windows(last[t] - first[t] + 1));
        parent[t] = i;
        lo = Math.min(lo, first[t]);
        hi = Math.max(hi, last[t]);
      }
      first[i] = lo;
      last[i] = hi;
      add(lo, windows(hi - lo + 1));
    }
    let total = 0;
    let left = l;
    let right = r;
    if (calm[l]) {
      const end = Math.min(last[root(l)], r);
      total += windows(end - l + 1);
      left = end + 1;
    }
    if (left <= r && calm[r]) {
      const start = first[root(r)];
      total += windows(r - start + 1);
      right = start - 1;
    }
    if (left <= right) total += upto(right) - upto(left - 1);
    answer[k] = total;
  }
  return answer;
}

const n = data[0];
const q = data[1];
const v = [0].concat(data.slice(2, 2 + n));
const queries = [];
for (let k = 0; k < q; k++) queries.push(data.slice(2 + n + 3 * k, 5 + n + 3 * k));
console.log(calmWindows(n, v, queries).join("\n"));
