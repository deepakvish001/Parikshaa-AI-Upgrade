const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// events[j] = [1, i, x] slot i becomes x, [2, l, r] question.
function pendingHours(slot, events) {
  const n = slot.length;
  let size = 1;
  while (size < n) size *= 2;
  const push = new Array(2 * size).fill(0);
  const take = new Array(2 * size).fill(0);
  const hours = new Array(2 * size).fill(0);
  const put = (node, v) => {
    push[node] = v > 0 ? 1 : 0;
    take[node] = v < 0 ? -v : 0;
    hours[node] = v > 0 ? v : 0;
  };
  // hours of the k oldest slips that the block of this node leaves
  const oldest = (node, k) => {
    let total = 0;
    while (node < size) {
      const left = 2 * node;
      const alive = push[left] - take[left + 1];
      if (k <= alive) {
        node = left;
      } else {
        if (alive > 0) {
          total += hours[node] - hours[left + 1];
          k -= alive;
        }
        node = left + 1;
      }
    }
    return k > 0 ? total + hours[node] : total;
  };
  const pull = (node) => {
    const left = 2 * node;
    const right = left + 1;
    const alive = push[left] - take[right];
    if (alive > 0) {
      const kept = oldest(left, alive);
      push[node] = alive + push[right];
      take[node] = take[left];
      hours[node] = hours[right] + kept;
    } else {
      push[node] = push[right];
      take[node] = take[left] - alive;
      hours[node] = hours[right];
    }
  };
  for (let i = 0; i < n; i++) put(size + i, slot[i]);
  for (let node = size - 1; node > 0; node--) pull(node);
  const answers = [];
  for (const [t, x, y] of events) {
    if (t === 1) {
      let node = size + x - 1;
      put(node, y);
      for (node >>= 1; node > 0; node >>= 1) pull(node);
      continue;
    }
    const first = [];
    const last = [];
    for (let lo = x - 1 + size, hi = y + size; lo < hi; lo >>= 1, hi >>= 1) {
      if (lo & 1) first.push(lo++);
      if (hi & 1) last.push(--hi);
    }
    const cover = first.concat(last.reverse());
    let total = 0;
    let waiting = 0;
    for (let i = cover.length - 1; i >= 0; i--) {
      const node = cover[i];
      const alive = push[node] - waiting;
      if (alive > 0) {
        total += oldest(node, alive);
        waiting = take[node];
      } else {
        waiting = take[node] - alive;
      }
    }
    answers.push(total);
  }
  return answers;
}

const [n, q] = data;
const slot = data.slice(2, 2 + n);
const events = [];
for (let i = 0; i < q; i++) events.push(data.slice(2 + n + 3 * i, 5 + n + 3 * i));
console.log(pendingHours(slot, events).join("\n"));
