const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// parent and year are 1-indexed; parent[1] is 0. Return the counts for racks 1..n.
function farEnoughPairs(n, parent, year) {
  const depth = new Int32Array(n + 1);
  const size = new Int32Array(n + 1).fill(1);
  const heavy = new Int32Array(n + 1);
  const child = new Int32Array(n + 1);
  const sibling = new Int32Array(n + 1);
  const start = new Int32Array(n + 1);
  const freeAt = new Int32Array(n + 1);
  const order = new Int32Array(n);
  for (let v = 2; v <= n; v++) depth[v] = depth[parent[v]] + 1;
  for (let v = n; v > 1; v--) {
    const p = parent[v];
    size[p] += size[v];
    sibling[v] = child[p];
    child[p] = v;
    if (!heavy[p] || size[v] > size[heavy[p]]) heavy[p] = v;
  }
  for (let v = 1; v <= n; v++) {
    const p = parent[v];
    if (v > 1) {
      if (heavy[p] === v) start[v] = start[p] + 1;
      else {
        start[v] = freeAt[p];
        freeAt[p] += size[v];
      }
    }
    freeAt[v] = start[v] + 1 + (heavy[v] ? size[heavy[v]] : 0);
    order[start[v]] = v;
  }
  const shift = n;
  const limit = 2 * n + 100000;
  const low = new Int32Array(limit + 1);
  const high = new Int32Array(limit + 1);
  const change = (tree, key, step) => {
    for (; key <= limit; key += key & -key) tree[key] += step;
  };
  const belowOrAt = (tree, key) => {
    let total = 0;
    for (; key > 0; key &= key - 1) total += tree[key];
    return total;
  };
  const put = (x, step) => {
    change(low, year[x] - depth[x] + shift, step);
    change(high, year[x] + depth[x] + shift, step);
  };
  let held = 0;
  const good = (b, turn) => {
    const over = held - belowOrAt(low, year[b] + depth[b] - 2 * turn + shift);
    const under = belowOrAt(high, year[b] - depth[b] + 2 * turn - 1 + shift);
    return held - over - under;
  };
  const answer = new Array(n + 1).fill(0);
  for (let first = n - 1; first >= 0; first--) {
    const head = order[first];
    if (head > 1 && heavy[parent[head]] === head) continue;
    let last = first;
    while (heavy[order[last]]) last++;
    held = 0;
    for (let at = last; at >= first; at--) {
      const v = order[at];
      const turn = depth[v];
      answer[v] += good(v, turn);
      put(v, 1);
      held++;
      for (let c = child[v]; c; c = sibling[c]) {
        if (c === heavy[v]) continue;
        for (let k = start[c]; k < start[c] + size[c]; k++) answer[v] += good(order[k], turn);
        for (let k = start[c]; k < start[c] + size[c]; k++) put(order[k], 1);
        held += size[c];
      }
    }
    for (let k = first; k < first + size[head]; k++) put(order[k], -1);
  }
  for (let v = n; v > 1; v--) answer[parent[v]] += answer[v];
  return answer.slice(1);
}

const n = data[0];
const parent = [0, 0, ...data.slice(1, n)];
const year = [0, ...data.slice(n)];
console.log(farEnoughPairs(n, parent, year).join(" "));
