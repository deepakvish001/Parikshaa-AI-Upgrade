const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// missions[j] = [l, r, m]. Return [mass, caught] for every mission.
function probeRuns(a, missions) {
  const vals = [...new Set(a)].sort((x, y) => x - y);
  const where = new Map(vals.map((x, i) => [x, i]));
  const SIZE = 1000000;
  const left = new Int32Array(SIZE), right = new Int32Array(SIZE), cnt = new Int32Array(SIZE);
  const tot = new Float64Array(SIZE);
  let used = 1, mass = 0, got = 0;
  const add = (old, lo, hi, k, x) => {
    const node = used++;
    left[node] = left[old];
    right[node] = right[old];
    cnt[node] = cnt[old] + 1;
    tot[node] = tot[old] + x;
    if (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (k <= mid) left[node] = add(left[old], lo, mid, k, x);
      else right[node] = add(right[old], mid + 1, hi, k, x);
    }
    return node;
  };
  const walk = (u, v, lo, hi) => {
    const c = cnt[v] - cnt[u];
    if (c === 0 || vals[lo] > mass) return;
    if (vals[hi] <= mass) {
      mass += tot[v] - tot[u];
      got += c;
      return;
    }
    const mid = (lo + hi) >> 1;
    walk(left[u], left[v], lo, mid);
    walk(right[u], right[v], mid + 1, hi);
  };
  const last = vals.length - 1;
  const roots = [0];
  for (const x of a) roots.push(add(roots[roots.length - 1], 0, last, where.get(x), x));
  return missions.map(([l, r, m]) => {
    mass = m;
    got = 0;
    walk(roots[l - 1], roots[r], 0, last);
    return [mass, got];
  });
}

const n = data[0], q = data[1];
const a = data.slice(2, n + 2);
const missions = [];
for (let j = 0; j < q; j++) missions.push(data.slice(n + 2 + 3 * j, n + 5 + 3 * j));
console.log(probeRuns(a, missions).map((p) => p.join(" ")).join("\n"));
