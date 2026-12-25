const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// events[i] is [1 or 2, l, r, v] or [3, p, k]. Return the answers of type 3, in order.
function nextLoaded(tickets, events) {
  const n = tickets.length;
  let size = 1;
  while (size < n) size *= 2;
  const top = new Array(2 * size).fill(-1);
  const add = new Array(2 * size).fill(0);
  const low = new Array(2 * size).fill(0);
  for (let i = 0; i < n; i++) top[size + i] = tickets[i];
  for (let node = size - 1; node > 0; node--) top[node] = Math.max(top[2 * node], top[2 * node + 1]);
  function apply(node, a, b) {
    top[node] = Math.max(top[node] + a, b);
    add[node] += a;
    low[node] = Math.max(low[node] + a, b);
  }
  function push(node) {
    if (add[node] || low[node]) {
      apply(2 * node, add[node], low[node]);
      apply(2 * node + 1, add[node], low[node]);
      add[node] = 0;
      low[node] = 0;
    }
  }
  function change(node, first, last, l, r, a) {
    if (r < first || last < l) return;
    if (l <= first && last <= r) {
      apply(node, a, 0);
      return;
    }
    push(node);
    const mid = (first + last) >> 1;
    change(2 * node, first, mid, l, r, a);
    change(2 * node + 1, mid + 1, last, l, r, a);
    top[node] = Math.max(top[2 * node], top[2 * node + 1]);
  }
  function search(node, first, last, p, k) {
    if (last < p || top[node] < k) return -1;
    if (first === last) return first;
    push(node);
    const mid = (first + last) >> 1;
    const found = search(2 * node, first, mid, p, k);
    return found >= 0 ? found : search(2 * node + 1, mid + 1, last, p, k);
  }
  const answers = [];
  for (const e of events) {
    if (e[0] === 3) {
      const found = search(1, 1, size, e[1], e[2]);
      answers.push(found <= n ? found : -1);
    } else {
      change(1, 1, size, e[1], e[2], e[0] === 1 ? e[3] : -e[3]);
    }
  }
  return answers;
}

const n = data[0], q = data[1];
const tickets = data.slice(2, 2 + n);
const events = [];
let at = 2 + n;
for (let i = 0; i < q; i++) {
  const length = data[at] === 3 ? 3 : 4;
  events.push(data.slice(at, at + length));
  at += length;
}
console.log(nextLoaded(tickets, events).join("\n"));
