const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// poles are 1..n. parent, strength and houses have index 0 unused.
function poweredHouses(parent, strength, houses, vs, ws) {
  const n = houses.length - 1;
  const size = new Int32Array(n + 1).fill(1);
  for (let i = n; i >= 2; i--) size[parent[i]] += size[i];
  const tin = new Int32Array(n + 1);
  const free = new Int32Array(n + 1);
  tin[1] = 1;
  free[1] = 2;
  const lines = [];
  for (let i = 2; i <= n; i++) {
    tin[i] = free[parent[i]];
    free[parent[i]] += size[i];
    free[i] = tin[i] + 1;
    lines.push(i);
  }
  const tree = new Int32Array(n + 2);
  const add = (i, x) => {
    for (; i <= n; i += i & -i) tree[i] += x;
  };
  const total = (i) => {
    let s = 0;
    for (; i > 0; i -= i & -i) s += tree[i];
    return s;
  };
  const reach = (v) => houses[v] + total(tin[v] + size[v] - 1) - total(tin[v] - 1);
  const top = Array.from({ length: n + 1 }, (_, i) => i);
  const find = (x) => {
    while (top[x] !== x) {
      top[x] = top[top[x]];
      x = top[x];
    }
    return x;
  };
  lines.sort((a, b) => strength[b] - strength[a]);
  const order = [...vs.keys()].sort((a, b) => ws[b] - ws[a]);
  const answer = new Array(vs.length).fill(0);
  let used = 0;
  for (const j of order) {
    while (used < lines.length && strength[lines[used]] >= ws[j]) {
      const c = lines[used];
      const p = parent[c];
      const x = reach(c);
      const t = find(p);
      add(tin[p], x);
      if (t > 1) add(tin[parent[t]], -x);
      top[c] = t;
      used++;
    }
    answer[j] = reach(vs[j]);
  }
  return answer;
}

const [n, q] = data;
const parent = [0, 0, ...data.slice(2, n + 1)];
const strength = [0, 0, ...data.slice(n + 1, 2 * n)];
const houses = [0, ...data.slice(2 * n, 3 * n)];
const vs = [];
const ws = [];
for (let i = 0; i < q; i++) {
  vs.push(data[3 * n + 2 * i]);
  ws.push(data[3 * n + 2 * i + 1]);
}
console.log(poweredHouses(parent, strength, houses, vs, ws).join("\n"));
