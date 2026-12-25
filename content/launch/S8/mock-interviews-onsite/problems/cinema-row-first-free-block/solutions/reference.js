const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// ops: ["B", 0, k] or ["L", x, k]. Return the answers of the B requests.
function seatDesk(n, ops) {
  const left = new Int32Array(4 * n), right = new Int32Array(4 * n);
  const best = new Int32Array(4 * n), lazy = new Int8Array(4 * n);
  const fill = (node, len, free) => {
    left[node] = right[node] = best[node] = free ? len : 0;
    lazy[node] = free;
  };
  const push = (node, lo, mid, hi) => {
    if (lazy[node] < 0) return;
    fill(2 * node, mid - lo + 1, lazy[node]);
    fill(2 * node + 1, hi - mid, lazy[node]);
    lazy[node] = -1;
  };
  const paint = (node, lo, hi, a, b, free) => {
    if (a <= lo && hi <= b) return fill(node, hi - lo + 1, free);
    const mid = (lo + hi) >> 1;
    push(node, lo, mid, hi);
    const x = 2 * node, y = x + 1;
    if (a <= mid) paint(x, lo, mid, a, b, free);
    if (b > mid) paint(y, mid + 1, hi, a, b, free);
    left[node] = left[x] < mid - lo + 1 ? left[x] : left[x] + left[y];
    right[node] = right[y] < hi - mid ? right[y] : right[y] + right[x];
    best[node] = Math.max(best[x], best[y], right[x] + left[y]);
  };
  const first = (node, lo, hi, k) => {
    if (lo === hi) return lo;
    const mid = (lo + hi) >> 1;
    push(node, lo, mid, hi);
    if (best[2 * node] >= k) return first(2 * node, lo, mid, k);
    if (right[2 * node] + left[2 * node + 1] >= k) return mid - right[2 * node] + 1;
    return first(2 * node + 1, mid + 1, hi, k);
  };
  fill(1, n, 1);
  const out = [];
  for (const [kind, x, k] of ops) {
    if (kind === "B") {
      const seat = best[1] >= k ? first(1, 1, n, k) : 0;
      if (seat) paint(1, 1, n, seat, seat + k - 1, 0);
      out.push(seat);
    } else {
      paint(1, 1, n, x, x + k - 1, 1);
    }
  }
  return out;
}

const n = Number(data[0]);
const ops = [];
let i = 2;
for (let e = 0; e < Number(data[1]); e++) {
  if (data[i] === "B") {
    ops.push(["B", 0, Number(data[i + 1])]);
    i += 2;
  } else {
    ops.push(["L", Number(data[i + 1]), Number(data[i + 2])]);
    i += 3;
  }
}
console.log(seatDesk(n, ops).join(" "));
