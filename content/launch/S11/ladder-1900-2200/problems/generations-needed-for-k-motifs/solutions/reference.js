const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// teacher[i] and motif[i] are for weaver i, 1..n. questions[j] = [v, k].
function generationsNeeded(n, teacher, motif, questions) {
  const size = new Int32Array(n + 1).fill(1), heavy = new Int32Array(n + 1);
  const place = new Int32Array(n + 1), freeAt = new Int32Array(n + 1);
  const depth = new Int32Array(n + 1).fill(1), order = new Int32Array(n).fill(1);
  for (let v = n; v > 1; v--) {
    const p = teacher[v];
    size[p] += size[v];
    if (!heavy[p] || size[v] > size[heavy[p]]) heavy[p] = v;
  }
  freeAt[1] = 1;
  for (let v = 2; v <= n; v++) {
    const p = teacher[v];
    depth[v] = depth[p] + 1;
    place[v] = freeAt[p];
    freeAt[p] += size[v];
    freeAt[v] = place[v] + 1;
    order[place[v]] = v;
  }
  const asked = Array.from({ length: n + 1 }, () => []);
  questions.forEach(([v, k], j) => asked[v].push([j, k]));
  const out = new Array(questions.length).fill(-1);
  const first = new Int32Array(n + 1), tree = new Int32Array(n + 1);
  let step = 1;
  while (2 * step <= n) step *= 2;
  const change = (d, by) => {
    for (; d <= n; d += d & -d) tree[d] += by;
  };
  let kinds = 0;
  const add = (u) => {
    const c = motif[u], d = depth[u];
    if (!first[c]) kinds++;
    else if (d < first[c]) change(first[c], -1);
    else return;
    first[c] = d;
    change(d, 1);
  };
  for (let head = 1; head <= n; head++) {
    if (head > 1 && heavy[teacher[head]] === head) continue;
    const chain = [];
    for (let v = head; v; v = heavy[v]) chain.push(v);
    kinds = 0;
    let from = 0, to = 0;
    for (let x = chain.length - 1; x >= 0; x--) {
      const v = chain[x], start = place[v], end = place[v] + size[v];
      if (to) {
        for (let i = start; i < from; i++) add(order[i]);
        for (let i = to; i < end; i++) add(order[i]);
      } else {
        for (let i = start; i < end; i++) add(order[i]);
      }
      from = start;
      to = end;
      for (const [j, k] of asked[v]) {
        if (k > kinds) continue;
        let at = 0, need = k;
        for (let jump = step; jump; jump >>= 1) {
          if (at + jump <= n && tree[at + jump] < need) {
            at += jump;
            need -= tree[at];
          }
        }
        out[j] = at + 1 - depth[v];
      }
    }
    for (let i = from; i < to; i++) {
      const c = motif[order[i]];
      if (first[c]) {
        change(first[c], -1);
        first[c] = 0;
      }
    }
  }
  return out;
}

const [n, q] = data;
const motif = [0, ...data.slice(2, n + 2)];
const teacher = [0, 0, ...data.slice(n + 2, 2 * n + 1)];
const questions = [];
for (let j = 0, at = 2 * n + 1; j < q; j++, at += 2) questions.push([data[at], data[at + 1]]);
console.log(generationsNeeded(n, teacher, motif, questions).join("\n"));
