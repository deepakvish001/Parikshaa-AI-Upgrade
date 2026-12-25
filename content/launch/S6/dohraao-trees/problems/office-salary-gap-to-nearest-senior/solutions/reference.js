const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function totalGap(n, parent, salary) {
  const values = salary.slice(1).sort((a, b) => a - b);
  const fen = new Int32Array(n + 1);
  const change = (at, by) => {
    for (; at <= n; at += at & -at) fen[at] += by;
  };
  const upto = (at) => {
    let s = 0;
    for (; at > 0; at -= at & -at) s += fen[at];
    return s;
  };
  const kth = (k) => {
    let at = 0;
    for (let step = 1 << 17; step; step >>= 1) {
      if (at + step <= n && fen[at + step] < k) {
        at += step;
        k -= fen[at];
      }
    }
    return at + 1;
  };
  const place = (v) => {
    let low = 0;
    let high = n - 1;
    while (low < high) {
      const mid = (low + high) >> 1;
      if (values[mid] < v) low = mid + 1;
      else high = mid;
    }
    return low + 1;
  };
  const children = Array.from({ length: n + 1 }, () => []);
  for (let i = 2; i <= n; i++) children[parent[i]].push(i);
  const stack = [1];
  let total = 0;
  let inside = 0;
  while (stack.length) {
    const node = stack.pop();
    if (node < 0) {
      change(place(salary[-node]), -1);
      inside--;
      continue;
    }
    const mine = salary[node];
    const at = place(mine);
    if (inside) {
      let best = Infinity;
      const below = upto(at - 1);
      if (below < inside) best = values[kth(below + 1) - 1] - mine;
      if (below) best = Math.min(best, mine - values[kth(below) - 1]);
      total += best;
    }
    change(at, 1);
    inside++;
    stack.push(-node);
    for (const c of children[node]) stack.push(c);
  }
  return total;
}

const n = data[0];
const salary = [0, ...data.slice(1, n + 1)];
const parent = [0, 0, ...data.slice(n + 1)];
console.log(totalGap(n, parent, salary));
