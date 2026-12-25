const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// events[j] = [1, i, x, 0] day i becomes x, [2, l, r, h] question. Returns [count, total] pairs.
function recordDays(a, events) {
  const n = a.length;
  let size = 1;
  while (size < n) size *= 2;
  const top = new Array(2 * size).fill(0);
  const days = new Array(2 * size).fill(0);
  const sums = new Array(2 * size).fill(0);
  const records = (node, limit) => {
    let count = 0;
    let summed = 0;
    while (node < size) {
      if (top[node] <= limit) return [count, summed];
      const left = 2 * node;
      if (top[left] <= limit) {
        node = left + 1;
      } else {
        count += days[node];
        summed += sums[node];
        node = left;
      }
    }
    if (top[node] > limit) {
      count += 1;
      summed += top[node];
    }
    return [count, summed];
  };
  const pull = (node) => {
    const left = 2 * node;
    top[node] = Math.max(top[left], top[left + 1]);
    [days[node], sums[node]] = records(left + 1, top[left]);
  };
  for (let i = 0; i < n; i++) top[size + i] = a[i];
  for (let node = size - 1; node > 0; node--) pull(node);
  const answers = [];
  for (const [t, x, y, h] of events) {
    if (t === 1) {
      let node = size + x - 1;
      top[node] = y;
      for (node >>= 1; node > 0; node >>= 1) pull(node);
      continue;
    }
    const first = [];
    const last = [];
    for (let lo = x - 1 + size, hi = y + size; lo < hi; lo >>= 1, hi >>= 1) {
      if (lo & 1) first.push(lo++);
      if (hi & 1) last.push(--hi);
    }
    let record = h;
    let count = 0;
    let summed = 0;
    for (const node of first.concat(last.reverse())) {
      const [c, s] = records(node, record);
      count += c;
      summed += s;
      record = Math.max(record, top[node]);
    }
    answers.push([count, summed - count * h]);
  }
  return answers;
}

const [n, q] = data;
const a = data.slice(2, 2 + n);
const events = [];
for (let i = 0; i < q; i++) events.push(data.slice(2 + n + 4 * i, 6 + n + 4 * i));
console.log(recordDays(a, events).map((r) => r.join(" ")).join("\n"));
