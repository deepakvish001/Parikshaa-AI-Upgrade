const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Raid i happens at minute t[i] on cells l[i]..r[i]. Return the q counts.
function hidingPlaces(w, t, l, r) {
  // a block is kept in a slot; slot order is the order of the cells
  const q = t.length;
  const m = q + 1;
  const names = [{ key: -1e10, raid: -1 }];
  for (let i = 0; i < q; i++) names.push({ key: l[i] - t[i], raid: i });
  names.sort((x, y) => x.key - y.key || x.raid - y.raid);
  const slotOf = new Int32Array(q);
  for (let s = 1; s < m; s++) slotOf[names[s].raid] = s + 1;
  const block = new Array(m + 1).fill(null);
  const tree = new Int32Array(m + 1);
  const add = (at, d) => {
    for (; at <= m; at += at & -at) tree[at] += d;
  };
  const below = (at) => {
    let sum = 0;
    for (; at > 0; at -= at & -at) sum += tree[at];
    return sum;
  };
  const kth = (k) => {
    let at = 0;
    let step = 1;
    while (step * 2 <= m) step *= 2;
    for (; step > 0; step >>= 1)
      if (at + step <= m && tree[at + step] < k) {
        at += step;
        k -= tree[at];
      }
    return at + 1;
  };
  const heap = [];
  const push = (item) => {
    let hole = heap.length;
    heap.push(item);
    while (hole > 0 && heap[(hole - 1) >> 1].when > item.when) {
      heap[hole] = heap[(hole - 1) >> 1];
      hole = (hole - 1) >> 1;
    }
    heap[hole] = item;
  };
  const pop = () => {
    const top = heap[0];
    const last = heap.pop();
    if (heap.length) {
      let hole = 0;
      while (2 * hole + 1 < heap.length) {
        let c = 2 * hole + 1;
        if (c + 1 < heap.length && heap[c + 1].when < heap[c].when) c++;
        if (heap[c].when >= last.when) break;
        heap[hole] = heap[c];
        hole = c;
      }
      heap[hole] = last;
    }
    return top;
  };
  let live = 0;
  let base = 0;
  let rate = 0;
  const answer = [];
  const drop = (s) => {
    base -= block[s].size;
    rate -= block[s].speed;
    block[s] = null;
    add(s, -1);
    live--;
  };
  for (let i = 0; i < q; i++) {
    const now = t[i];
    let lo = l[i];
    let hi = r[i];
    while (heap.length && heap[0].when <= now) {
      const top = pop();
      if (block[top.slot] && block[top.slot].born === top.born) drop(top.slot);
    }
    let low = 0;
    let high = m;
    while (low < high) {
      const mid = (low + high) >> 1;
      if (names[mid].key < lo - 1 - now) low = mid + 1;
      else high = mid;
    }
    let rank = below(low);
    if (rank > 0) {
      const prev = block[kth(rank)];
      if ((prev.wallRight ? w : prev.b - now) >= lo - 1) rank--;
    }
    let reuse = 0;
    while (rank < live) {
      const s = kth(rank + 1);
      const old = block[s];
      const left = old.wallLeft ? 1 : old.a + now;
      if (left > r[i] + 1) break;
      const right = old.wallRight ? w : old.b - now;
      if (left < lo) {
        lo = left;
        reuse = s;
      }
      hi = Math.max(hi, right);
      drop(s);
    }
    const s = lo === 1 ? 1 : reuse || slotOf[i];
    const wallLeft = lo === 1;
    const wallRight = hi === w;
    const a = lo - now;
    const b = hi + now;
    const size = (wallRight ? w : b) - (wallLeft ? 1 : a) + 1;
    const speed = (wallLeft ? 0 : 1) + (wallRight ? 0 : 1);
    block[s] = { a, b, size, speed, born: i, wallLeft, wallRight };
    add(s, 1);
    live++;
    base += size;
    rate += speed;
    if (!wallLeft && !wallRight) push({ when: Math.floor((b - a) / 2) + 1, slot: s, born: i });
    else if (!wallLeft) push({ when: w - a + 1, slot: s, born: i });
    else if (!wallRight) push({ when: b, slot: s, born: i });
    answer.push(w - (base - rate * now));
  }
  return answer;
}

const w = data[0];
const t = [];
const l = [];
const r = [];
for (let at = 2; at < data.length; at += 3) {
  t.push(data[at]);
  l.push(data[at + 1]);
  r.push(data[at + 2]);
}
console.log(hidingPlaces(w, t, l, r).join(" "));
