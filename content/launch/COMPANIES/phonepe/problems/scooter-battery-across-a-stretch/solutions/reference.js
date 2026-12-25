const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function join(a, b) {
  return [a[0] + b[0], Math.min(b[2], Math.max(b[1], a[1] + b[0])), Math.min(b[2], Math.max(b[1], a[2] + b[0]))];
}

// events[j] = [1, i, x] or [2, l, r, s]
function batteryLevels(v, cap, events) {
  let size = 1;
  while (size < v.length) size *= 2;
  const tree = new Array(2 * size);
  for (let i = 0; i < size; i++) tree[size + i] = [i < v.length ? v[i] : 0, 0, cap];
  for (let node = size - 1; node > 0; node--) tree[node] = join(tree[2 * node], tree[2 * node + 1]);
  const levels = [];
  for (const e of events) {
    if (e[0] === 1) {
      let node = size + e[1] - 1;
      tree[node] = [e[2], 0, cap];
      for (node >>= 1; node > 0; node >>= 1) tree[node] = join(tree[2 * node], tree[2 * node + 1]);
    } else {
      let first = [0, 0, cap], last = [0, 0, cap];
      for (let left = size + e[1] - 1, right = size + e[2]; left < right; left >>= 1, right >>= 1) {
        if (left & 1) first = join(first, tree[left++]);
        if (right & 1) last = join(tree[--right], last);
      }
      const all = join(first, last);
      levels.push(Math.min(all[2], Math.max(all[1], e[3] + all[0])));
    }
  }
  return levels;
}

let at = 0;
const n = data[at++], q = data[at++], cap = data[at++];
const v = data.slice(at, at + n);
at += n;
const events = [];
for (let j = 0; j < q; j++) {
  const length = data[at] === 1 ? 3 : 4;
  events.push(data.slice(at, at + length));
  at += length;
}
console.log(batteryLevels(v, cap, events).join("\n"));
