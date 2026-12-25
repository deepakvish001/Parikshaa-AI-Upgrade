const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// a[i] and parent[i] are for island i, 1-indexed. Return an array of the n answers.
function longestRuns(n, a, parent) {
  const sorted = Int32Array.from(a.slice(1)).sort();
  let m = 0;
  for (let i = 0; i < n; i++) if (m === 0 || sorted[m - 1] !== sorted[i]) sorted[m++] = sorted[i];
  const values = sorted.subarray(0, m);
  const where = new Map();
  for (let i = 0; i < m; i++) where.set(values[i], i);
  const size = new Int32Array(n + 1).fill(1), heavy = new Int32Array(n + 1), enter = new Int32Array(n + 1);
  const freeAt = new Int32Array(n + 1), order = new Int32Array(n), id = new Int32Array(n + 1);
  const first = new Int32Array(n + 1), next = new Int32Array(n + 1);
  for (let v = 1; v <= n; v++) id[v] = where.get(a[v]);
  for (let v = n; v > 1; v--) {
    const p = parent[v];
    size[p] += size[v];
    if (heavy[p] === 0 || size[v] > size[heavy[p]]) heavy[p] = v;
    next[v] = first[p];
    first[p] = v;
  }
  freeAt[1] = 1;
  order[0] = 1;
  for (let v = 2; v <= n; v++) {
    const p = parent[v];
    enter[v] = freeAt[p];
    freeAt[p] += size[v];
    freeAt[v] = enter[v] + 1;
    order[enter[v]] = v;
  }
  const present = new Uint8Array(m), other = new Int32Array(m), answer = new Array(n).fill(0);
  let best = 0;
  function add(i) {
    if (present[i]) return;
    present[i] = 1;
    let left = i, right = i;
    if (i > 0 && present[i - 1] && values[i - 1] === values[i] - 1) left = other[i - 1];
    if (i + 1 < m && present[i + 1] && values[i + 1] === values[i] + 1) right = other[i + 1];
    other[left] = right;
    other[right] = left;
    let found = values[right] - values[left] + 2;
    let up = right + 1, down = left - 1;
    if (up < m && values[up] === values[right] + 1) up++;
    if (down >= 0 && values[down] === values[left] - 1) down--;
    if (up < m && present[up] && values[up] === values[right] + 2)
      found = values[other[up]] - values[left] + 1;
    if (down >= 0 && present[down] && values[down] === values[left] - 2)
      found = Math.max(found, values[right] - values[other[down]] + 1);
    if (found > best) best = found;
  }
  const stack = [3];
  while (stack.length) {
    let code = stack.pop();
    if (code > 0) {
      const v = code >> 1, big = heavy[v];
      stack.push(-code);
      if (big !== 0) stack.push(big * 2 + 1);
      for (let child = first[v]; child !== 0; child = next[child]) if (child !== big) stack.push(child * 2);
      continue;
    }
    code = -code;
    const v = code >> 1, keep = code & 1;
    const start = enter[v], stop = start + size[v];
    let from = start, to = start;
    if (heavy[v] !== 0) { from = enter[heavy[v]]; to = from + size[heavy[v]]; }
    for (let at = start; at < from; at++) add(id[order[at]]);
    for (let at = to; at < stop; at++) add(id[order[at]]);
    answer[v - 1] = best;
    if (keep === 0) {
      for (let at = start; at < stop; at++) present[id[order[at]]] = 0;
      best = 0;
    }
  }
  return answer;
}

const n = data[0];
const a = [0, ...data.slice(1, n + 1)];
const parent = [0, 0, ...data.slice(n + 1)];
console.log(longestRuns(n, a, parent).join(" "));
