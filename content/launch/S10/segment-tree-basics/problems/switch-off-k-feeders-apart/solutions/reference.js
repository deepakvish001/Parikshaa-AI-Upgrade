const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// events[j] = [1, i, x, 0] load of feeder i becomes x, [2, l, r, k] question.
function bestRelief(load, events) {
  const low = -Infinity;
  const leaf = (x) => {
    const node = new Array(16).fill(low);
    node[0] = 0;
    node[13] = x;
    return node;
  };
  const merge = (left, right) => {
    const res = new Array(16).fill(low);
    for (let a = 0; a < 16; a += 8)
      for (let i = 0; i < 4; i++) {
        const open = left[a + i];
        const either = Math.max(open, left[a + 4 + i]);
        for (let j = 0; i + j < 4; j++)
          for (let d = 0; d < 8; d += 4) {
            const v = Math.max(either + right[d + j], open + right[8 + d + j]);
            if (v > res[a + d + i + j]) res[a + d + i + j] = v;
          }
      }
    return res;
  };
  const n = load.length;
  let size = 1;
  while (size < n) size *= 2;
  const tree = new Array(2 * size).fill(leaf(0));
  for (let i = 0; i < n; i++) tree[size + i] = leaf(load[i]);
  for (let node = size - 1; node > 0; node--) tree[node] = merge(tree[2 * node], tree[2 * node + 1]);
  const answers = [];
  for (const [t, a, b, k] of events) {
    if (t === 1) {
      let node = size + a - 1;
      tree[node] = leaf(b);
      for (node >>= 1; node > 0; node >>= 1) tree[node] = merge(tree[2 * node], tree[2 * node + 1]);
      continue;
    }
    const first = [];
    const last = [];
    for (let lo = a - 1 + size, hi = b + size; lo < hi; lo >>= 1, hi >>= 1) {
      if (lo & 1) first.push(lo++);
      if (hi & 1) last.push(--hi);
    }
    let open = [0, low, low, low];
    let taken = [low, low, low, low];
    for (const node of first.concat(last.reverse())) {
      const block = tree[node];
      const nextOpen = [low, low, low, low];
      const nextTaken = [low, low, low, low];
      for (let i = 0; i <= k; i++) {
        const either = Math.max(open[i], taken[i]);
        for (let j = 0; i + j <= k; j++) {
          nextOpen[i + j] = Math.max(nextOpen[i + j], either + block[j], open[i] + block[8 + j]);
          nextTaken[i + j] = Math.max(nextTaken[i + j], either + block[4 + j], open[i] + block[12 + j]);
        }
      }
      open = nextOpen;
      taken = nextTaken;
    }
    const best = Math.max(open[k], taken[k]);
    answers.push(best >= 0 ? best : -1);
  }
  return answers;
}

const [n, q] = data;
const load = data.slice(2, 2 + n);
const events = [];
for (let i = 0; i < q; i++) events.push(data.slice(2 + n + 4 * i, 6 + n + 4 * i));
console.log(bestRelief(load, events).join("\n"));
