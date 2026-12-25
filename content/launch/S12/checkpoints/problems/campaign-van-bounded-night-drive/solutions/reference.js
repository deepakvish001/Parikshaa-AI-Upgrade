const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// a min-heap of [key, weight]; the left side stores negated places
function heapAdd(h, item) {
  let i = h.length;
  h.push(item);
  while (i > 0 && h[(i - 1) >> 1][0] > item[0]) {
    h[i] = h[(i - 1) >> 1];
    i = (i - 1) >> 1;
  }
  h[i] = item;
}
function heapDrop(h) {
  const last = h.pop();
  if (!h.length) return;
  let i = 0;
  while (2 * i + 1 < h.length) {
    let c = 2 * i + 1;
    if (c + 1 < h.length && h[c + 1][0] < h[c][0]) c++;
    if (h[c][0] >= last[0]) break;
    h[i] = h[c];
    i = c;
  }
  h[i] = last;
}
// a, w, lo, hi are for days 0..n-1 (lo[0] = hi[0] = 0). Return the smallest total loss.
function leastLoss(n, a, w, lo, hi) {
  const left = [], right = [];
  let shiftLeft = 0, shiftRight = 0, best = 0;
  for (let i = 0; i < n; i++) {
    shiftLeft += lo[i];
    shiftRight += hi[i];
    const place = a[i];
    let rest = w[i], moved = 0;
    while (rest && left.length && shiftLeft - left[0][0] > place) {
      const top = shiftLeft - left[0][0], take = Math.min(rest, left[0][1]);
      if (take < left[0][1]) left[0][1] -= take;
      else heapDrop(left);
      heapAdd(right, [top - shiftRight, take]);
      best += take * (top - place);
      moved += take;
      rest -= take;
    }
    if (moved) heapAdd(left, [shiftLeft - place, moved]);
    if (rest) heapAdd(right, [place - shiftRight, rest]);
    rest = w[i];
    moved = 0;
    while (rest && right.length && right[0][0] + shiftRight < place) {
      const top = right[0][0] + shiftRight, take = Math.min(rest, right[0][1]);
      if (take < right[0][1]) right[0][1] -= take;
      else heapDrop(right);
      heapAdd(left, [shiftLeft - top, take]);
      best += take * (place - top);
      moved += take;
      rest -= take;
    }
    if (moved) heapAdd(right, [place - shiftRight, moved]);
    if (rest) heapAdd(left, [shiftLeft - place, rest]);
  }
  return best;
}

const n = data[0];
const a = [data[1]], w = [data[2]], lo = [0], hi = [0];
for (let i = 3; i < data.length; i += 4) {
  a.push(data[i]);
  w.push(data[i + 1]);
  lo.push(data[i + 2]);
  hi.push(data[i + 3]);
}
console.log(String(leastLoss(n, a, w, lo, hi)));
