const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

const UNIT = 262144; // a kink is stored as position * UNIT + weight
const fall = [], rise = []; // kinks of the falling arm (positions negated) and of the rising arm
let dl = 0, dr = 0; // real position = dl - stored on the left, dr + stored on the right

function heapPush(heap, x) {
  let i = heap.length;
  heap.push(x);
  while (i > 0) {
    const up = (i - 1) >> 1;
    if (heap[up] <= x) break;
    heap[i] = heap[up];
    i = up;
  }
  heap[i] = x;
}

function heapPop(heap) {
  const top = heap[0];
  const x = heap.pop();
  const size = heap.length;
  if (size === 0) return top;
  let i = 0;
  while (2 * i + 1 < size) {
    let j = 2 * i + 1;
    if (j + 1 < size && heap[j + 1] < heap[j]) j++;
    if (heap[j] >= x) break;
    heap[i] = heap[j];
    i = j;
  }
  heap[i] = x;
  return top;
}

const placeOf = (code) => Math.floor(code / UNIT);
const weightOf = (code) => code - placeOf(code) * UNIT;

function addKink(heap, position, weight) {
  if (weight > 0) heapPush(heap, position * UNIT + weight);
}

function takeOne(heap) {
  if (weightOf(heap[0]) === 1) heapPop(heap);
  else heap[0]--;
}

// The wind pushes the two arms into each other. Return the new least value.
function meet(w, least) {
  let lv = least, rv = least, ls = 0, rs = 0;
  let lp = dl - placeOf(fall[0]), rp = dr + placeOf(rise[0]);
  while (true) {
    const hasL = fall.length > 0, hasR = rise.length > 0;
    const p = hasL ? dl - placeOf(fall[0]) : 0;
    const r = hasR ? dr + placeOf(rise[0]) : 0;
    const fp = lv + ls * (lp - p), fr = rv + rs * (r - rp);
    const close = hasL && hasR && r - p < 2 * w;
    if (hasL && (fp <= rv + rs * (p + 2 * w - rp) || (close && fp <= fr))) {
      ls += weightOf(heapPop(fall));
      lv = fp;
      lp = p;
    } else if (hasR && (close || fr <= lv + ls * (lp - r + 2 * w))) {
      rs += weightOf(heapPop(rise));
      rv = fr;
      rp = r;
    } else {
      break;
    }
  }
  const c = Math.floor((lv - rv + ls * (lp + w) + rs * (rp - w)) / (ls + rs));
  const low = lv + ls * (lp + w - c);
  const high = rv + rs * (c + 1 + w - rp);
  const mid = high - low;
  const newL = dl + w, newR = dr - w;
  if (mid >= 0) {
    addKink(fall, newL - c, ls);
    addKink(rise, c - newR, mid);
    addKink(rise, c + 1 - newR, rs - mid);
    return low;
  }
  addKink(fall, newL - c, ls + mid);
  addKink(fall, newL - c - 1, -mid);
  addKink(rise, c + 1 - newR, rs);
  return high;
}

// How many positions are smaller than x.
function smaller(position, x) {
  let lo = 0, hi = position.length;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (position[mid] < x) lo = mid + 1;
    else hi = mid;
  }
  return lo;
}

// Return the best sure total for every start.
function boatCosts(n, m, d, a, starts) {
  let least = 0;
  for (let i = n - 1; i >= 0; i--) {
    const x = a[i];
    const p = fall.length ? dl - placeOf(fall[0]) : x;
    const r = rise.length ? dr + placeOf(rise[0]) : x;
    if (p > x) {
      least += p - x;
      takeOne(fall);
      addKink(rise, p - dr, 1);
      addKink(fall, dl - x, 2);
    } else if (r < x) {
      least += x - r;
      takeOne(rise);
      addKink(fall, dl - r, 1);
      addKink(rise, x - dr, 2);
    } else {
      addKink(fall, dl - x, 1);
      addKink(rise, x - dr, 1);
    }
    const gap = dr + placeOf(rise[0]) - (dl - placeOf(fall[0]));
    if (gap < 2 * d[i]) least = meet(d[i], least);
    dl += d[i] - m[i];
    dr += m[i] - d[i];
  }
  const lpos = [], lw = [0], lt = [0], rpos = [], rw = [0], rt = [0];
  while (fall.length) {
    const code = heapPop(fall), p = dl - placeOf(code), weight = weightOf(code);
    lw.push(lw[lpos.length] + weight);
    lt.push(lt[lpos.length] + weight * p);
    lpos.push(-p);
  }
  while (rise.length) {
    const code = heapPop(rise), p = dr + placeOf(code), weight = weightOf(code);
    rw.push(rw[rpos.length] + weight);
    rt.push(rt[rpos.length] + weight * p);
    rpos.push(p);
  }
  return starts.map((s) => {
    const i = smaller(lpos, -s), j = smaller(rpos, s);
    return least + lt[i] - lw[i] * s + rw[j] * s - rt[j];
  });
}

const n = data[0], q = data[1];
const m = [], d = [], a = [];
for (let i = 0; i < n; i++) {
  m.push(data[2 + 3 * i]);
  d.push(data[3 + 3 * i]);
  a.push(data[4 + 3 * i]);
}
const starts = data.slice(2 + 3 * n, 2 + 3 * n + q);
console.log(boatCosts(n, m, d, a, starts).join("\n"));
