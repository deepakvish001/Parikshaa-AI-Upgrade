const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
let size = 1;
let top, seen;
function countFrom(node, eye) {
  let total = 0;
  while (true) {
    if (top[node] <= eye) return total;
    if (node >= size) return total + 1;
    const left = 2 * node;
    if (top[left] <= eye) node = left + 1;
    else { total += seen[node] - seen[left]; node = left; }
  }
}
function pull(node) {
  const left = 2 * node;
  top[node] = Math.max(top[left], top[left + 1]);
  seen[node] = seen[left] + countFrom(left + 1, top[left]);
}
// events are [1, i, v] or [2, l, e], poles numbered from 1. Return the answers of type 2.
function countSeen(heights, events) {
  const n = heights.length;
  while (size < n) size *= 2;
  top = new Int32Array(2 * size);
  seen = new Int32Array(2 * size);
  for (let i = 0; i < n; i++) { top[size + i] = heights[i]; seen[size + i] = 1; }
  for (let node = size - 1; node > 0; node--) pull(node);
  const answers = [];
  for (const [kind, x, y] of events) {
    let node = size + x - 1;
    if (kind === 1) {
      top[node] = y;
      for (node >>= 1; node > 0; node >>= 1) pull(node);
      continue;
    }
    let eye = y, total = 0;
    while (node > 0) {
      total += countFrom(node, eye);
      eye = Math.max(eye, top[node]);
      while (node & 1) node >>= 1;
      if (node > 0) node++;
    }
    answers.push(total);
  }
  return answers;
}
const n = data[0], q = data[1];
const heights = data.slice(2, 2 + n);
const events = [];
for (let k = 0; k < q; k++) events.push(data.slice(2 + n + 3 * k, 5 + n + 3 * k));
console.log(countSeen(heights, events).join("\n"));
