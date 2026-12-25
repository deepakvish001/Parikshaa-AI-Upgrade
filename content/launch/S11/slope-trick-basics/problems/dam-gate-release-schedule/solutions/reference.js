const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function makeHeap() {
  const items = [];
  return {
    items,
    push(key, piece) {
      let i = items.length;
      items.push(null);
      while (i > 0 && items[(i - 1) >> 1].key > key) {
        items[i] = items[(i - 1) >> 1];
        i = (i - 1) >> 1;
      }
      items[i] = { key, piece };
    },
    pop() {
      const last = items.pop();
      if (!items.length) return;
      let i = 0;
      while (2 * i + 1 < items.length) {
        let c = 2 * i + 1;
        if (c + 1 < items.length && items[c + 1].key < items[c].key) c++;
        if (items[c].key >= last.key) break;
        items[i] = items[c];
        i = c;
      }
      items[i] = last;
    },
  };
}

// Arrays are 0-indexed by day. Return the smallest total cost.
function damCost(s, r, d, c, p, q) {
  const low = makeHeap();
  const high = makeHeap();
  const all = [];
  const add = (slope, length) => {
    if (length <= 0) return;
    const piece = { slope, length };
    all.push(piece);
    low.push(slope, piece);
    high.push(-slope, piece);
  };
  let right = s;
  let value = 0;
  let total = 0;
  for (let i = 0; i < r.length; i++) {
    right += r[i];
    value += q[i] * d[i];
    // a piece cut from one end is left in the other heap with length 0
    while (low.items.length && (!low.items[0].piece.length || low.items[0].piece.slope <= -p[i])) {
      total -= low.items[0].piece.length;
      low.items[0].piece.length = 0;
      low.pop();
    }
    add(q[i], d[i]);
    total += d[i];
    if (total < right) {
      add(-p[i], right - total);
    } else {
      let extra = total - right;
      while (extra > 0) {
        const piece = low.items[0].piece;
        const cut = Math.min(extra, piece.length);
        piece.length -= cut;
        extra -= cut;
        if (!piece.length) low.pop();
      }
    }
    while (right > c[i]) {
      const piece = high.items[0].piece;
      const cut = Math.min(right - c[i], piece.length);
      value -= piece.slope * cut;
      piece.length -= cut;
      right -= cut;
      if (!piece.length) high.pop();
    }
    total = right;
  }
  for (const piece of all) if (piece.slope > 0) value -= piece.slope * piece.length;
  return value;
}

const n = data[0];
const row = (k) => data.slice(2 + k * n, 2 + (k + 1) * n);
console.log(String(damCost(data[1], row(0), row(1), row(2), row(3), row(4))));
