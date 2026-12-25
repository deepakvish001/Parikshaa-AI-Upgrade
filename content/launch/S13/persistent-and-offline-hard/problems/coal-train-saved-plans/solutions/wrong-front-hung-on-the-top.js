const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Line i has kind[i], the old plan plan[i] and value[i] (x or w, else 0). Return the answers in order.
function answerCage(kind, plan, value) {
  const q = kind.length;
  const seen = new Set();
  let many = 0;
  for (let i = 0; i < q; i++) {
    if (kind[i] <= 2) {
      seen.add(value[i]);
      many++;
    }
  }
  if (seen.size === 0) seen.add(1);
  const values = Float64Array.from(seen).sort();
  const rank = new Map();
  values.forEach((x, i) => rank.set(x, i));
  const last = values.length - 1;
  // the tree of wagons; node 0 is no wagon
  const parent = new Int32Array(q + 1);
  const jump = new Int32Array(q + 1);
  const depth = new Int32Array(q + 1);
  const root = new Int32Array(q + 1);
  let nodes = 1;
  // the count trees; tree node 0 is empty
  const room = many * 18 + 1;
  const left = new Int32Array(room);
  const right = new Int32Array(room);
  const number = new Int32Array(room);
  const total = new Float64Array(room);
  let used = 1;
  // each plan: its two end nodes and the top node of the path
  const front = [0];
  const back = [0];
  const top = [0];
  const answers = [];
  for (let i = 0; i < q; i++) {
    const k = kind[i];
    let x = value[i];
    let f = front[plan[i]];
    let b = back[plan[i]];
    let t = top[plan[i]];
    if (k === 6) {
      let c = root[f];
      let d = root[b];
      let e = root[t];
      let g = root[parent[t]];
      let lo = 0;
      let hi = last;
      let taken = 0;
      while (lo < hi) {
        const mid = (lo + hi) >> 1;
        const c1 = left[c];
        const d1 = left[d];
        const e1 = left[e];
        const g1 = left[g];
        const weight = total[c1] + total[d1] - total[e1] - total[g1];
        if (weight <= x) {
          x -= weight;
          taken += number[c1] + number[d1] - number[e1] - number[g1];
          c = right[c];
          d = right[d];
          e = right[e];
          g = right[g];
          lo = mid + 1;
        } else {
          c = c1;
          d = d1;
          e = e1;
          g = g1;
          hi = mid;
        }
      }
      const same = number[c] + number[d] - number[e] - number[g];
      answers.push(taken + Math.min(same, Math.floor(x / values[lo])));
      continue;
    }
    if (k <= 2) {
      const u = k === 1 ? (f === b ? f : t) : b;
      const node = nodes++;
      parent[node] = u;
      depth[node] = depth[u] + 1;
      const j = jump[u];
      jump[node] = depth[u] - depth[j] === depth[j] - depth[jump[j]] ? jump[j] : u;
      let old = root[u];
      let lo = 0;
      let hi = last;
      const spot = rank.get(x);
      root[node] = used;
      for (;;) {
        const fresh = used++;
        number[fresh] = number[old] + 1;
        total[fresh] = total[old] + x;
        if (lo === hi) break;
        const mid = (lo + hi) >> 1;
        if (spot <= mid) {
          left[fresh] = used;
          right[fresh] = right[old];
          old = left[old];
          hi = mid;
        } else {
          left[fresh] = left[old];
          right[fresh] = used;
          old = right[old];
          lo = mid + 1;
        }
      }
      if (f === 0) f = b = t = node;
      else if (k === 1) f = node;
      else b = node;
    } else if (k === 5) {
      [f, b] = [b, f];
    } else if (f === b) {
      f = b = t = 0;
    } else {
      // `end` loses its wagon, the walk starts at the far end
      let end = k === 3 ? f : b;
      if (end === t) {
        const want = depth[end] + 1;
        end = k === 3 ? b : f;
        while (depth[end] > want) end = depth[jump[end]] >= want ? jump[end] : parent[end];
        t = end;
      } else {
        end = parent[end];
      }
      if (k === 3) f = end;
      else b = end;
    }
    front.push(f);
    back.push(b);
    top.push(t);
  }
  return answers;
}

const kind = [];
const plan = [];
const value = [];
let at = 1;
for (let i = 0; i < data[0]; i++) {
  const k = data[at];
  kind.push(k);
  plan.push(data[at + 1]);
  const has = k <= 2 || k === 6;
  value.push(has ? data[at + 2] : 0);
  at += has ? 3 : 2;
}
console.log(answerCage(kind, plan, value).join("\n"));
