const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// events[j] = [1, i, x] meter i shows x, [2, l, r] question. One sorted list per question.
function commonCodes(code, events) {
  const n = code.length;
  const wide = n + 1;
  const now = code.slice();
  const all = code.map((c, i) => c * wide + i + 1);
  for (const [t, i, x] of events) if (t === 1) all.push(x * wide + i);
  const keys = Float64Array.from(new Set(all)).sort();
  const m = keys.length;
  const fen = new Int32Array(m + 1);
  const place = (key) => {
    let lo = 0;
    let hi = m;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (keys[mid] < key) lo = mid + 1;
      else hi = mid;
    }
    return lo;
  };
  const change = (key, d) => {
    for (let i = place(key) + 1; i <= m; i += i & -i) fen[i] += d;
  };
  const upto = (i) => {
    let total = 0;
    for (; i > 0; i &= i - 1) total += fen[i];
    return total;
  };
  const join = (left, right) => {
    let [a, x, b, y] = left;
    for (let j = 0; j < 4; j += 2) {
      const c = right[j];
      let k = right[j + 1];
      if (!k) continue;
      if (x && c === a) x += k;
      else if (y && c === b) y += k;
      else if (!x) [a, x] = [c, k];
      else if (!y) [b, y] = [c, k];
      else {
        const d = Math.min(x, y, k);
        x -= d;
        y -= d;
        k -= d;
        if (k) {
          if (!x) [a, x] = [c, k];
          else [b, y] = [c, k];
        }
      }
    }
    return [a, x, b, y];
  };
  let size = 1;
  while (size < n) size *= 2;
  const tree = new Array(2 * size).fill([0, 0, 0, 0]);
  for (let i = 0; i < n; i++) {
    tree[size + i] = [code[i], 1, 0, 0];
    change(code[i] * wide + i + 1, 1);
  }
  for (let node = size - 1; node > 0; node--) tree[node] = join(tree[2 * node], tree[2 * node + 1]);
  const answers = [];
  for (const [t, a, b] of events) {
    if (t === 1) {
      change(now[a - 1] * wide + a, -1);
      change(b * wide + a, 1);
      now[a - 1] = b;
      tree[size + a - 1] = [b, 1, 0, 0];
      for (let node = (size + a - 1) >> 1; node > 0; node >>= 1) tree[node] = join(tree[2 * node], tree[2 * node + 1]);
      continue;
    }
    let best = [0, 0, 0, 0];
    for (let lo = a - 1 + size, hi = b + size; lo < hi; lo >>= 1, hi >>= 1) {
      if (lo & 1) best = join(best, tree[lo++]);
      if (hi & 1) best = join(best, tree[--hi]);
    }
    const found = [];
    for (let j = 0; j < 4; j += 2) {
      if (!best[j + 1]) continue;
      const times = upto(place(best[j] * wide + b + 1)) - upto(place(best[j] * wide + a));
      if (3 * times > b - a + 1) found.push(best[j]);
    }
    answers.push(found.sort((p, r) => p - r));
  }
  return answers;
}

const [n, q] = data;
const code = data.slice(2, 2 + n);
const events = [];
for (let i = 0; i < q; i++) events.push(data.slice(2 + n + 3 * i, 5 + n + 3 * i));
console.log(commonCodes(code, events).map((found) => (found.length ? found.join(" ") : "-1")).join("\n"));
