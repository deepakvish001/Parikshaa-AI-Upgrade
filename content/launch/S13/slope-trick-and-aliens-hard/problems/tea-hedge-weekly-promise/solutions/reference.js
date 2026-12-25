const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

class Heap {
  constructor() {
    this.a = [];
  }
  push(x) {
    const a = this.a;
    let i = a.length;
    a.push(x);
    while (i > 0 && a[(i - 1) >> 1] > x) {
      a[i] = a[(i - 1) >> 1];
      i = (i - 1) >> 1;
    }
    a[i] = x;
  }
  pop() {
    const a = this.a, top = a[0], x = a.pop(), len = a.length;
    if (len === 0) return top;
    let i = 0;
    while (2 * i + 1 < len) {
      let c = 2 * i + 1;
      if (c + 1 < len && a[c + 1] < a[c]) c++;
      if (a[c] >= x) break;
      a[i] = a[c];
      i = c;
    }
    a[i] = x;
    return top;
  }
}

// A log is a flat list: place, how many, place, how many, ...; how many = 0 asks a question.
// Sums, over all questions, the distances from the asked place down to all points below it.
function replay(log) {
  const some = [];
  for (let j = 0; j < log.length; j += 2) if (log[j + 1] !== 0) some.push(log[j]);
  const places = Float64Array.from(some).sort();
  const size = places.length;
  const num = new Float64Array(size + 1), summed = new Float64Array(size + 1);
  let answer = 0;
  for (let j = 0; j < log.length; j += 2) {
    const p = log[j], m = log[j + 1];
    let i = 0, end = size;
    while (i < end) {
      const mid = (i + end) >> 1;
      if (places[mid] < p) i = mid + 1;
      else end = mid;
    }
    if (m !== 0) {
      for (i++; i <= size; i += i & -i) {
        num[i] += m;
        summed[i] += p * m;
      }
    } else {
      for (; i > 0; i &= i - 1) answer += p * num[i] - summed[i];
    }
  }
  return answer;
}

// The cost of all bushes before bush i when bush i has height wanted[i], summed over i.
function before(n, step, a, wanted) {
  const left = new Heap(), right = new Heap(); // left: negated; true place in right = stored + off
  const llog = [], rlog = [];
  let off = 0, total = 0, lowest = 0;
  for (let i = 0; i < n; i++) {
    const x = a[i], v = wanted[i];
    total += lowest;
    off += step;
    const lo = i === 0 ? x : -left.a[0], hi = i === 0 ? x : right.a[0] + off;
    if (i > 0 && v < lo) llog.push(-v, 0);
    if (i > 0 && v > hi) rlog.push(v - off, 0);
    let l = 1, r = 1; // how many copies of x go to each side
    if (x < lo) {
      lowest += lo - x;
      left.pop();
      right.push(lo - off);
      llog.push(-lo, -1);
      rlog.push(lo - off, 1);
      l = 2;
      r = 0;
    } else if (x > hi) {
      lowest += x - hi;
      right.pop();
      left.push(-hi);
      rlog.push(hi - off, -1);
      llog.push(-hi, 1);
      l = 0;
      r = 2;
    }
    for (let k = 0; k < l; k++) left.push(-x);
    for (let k = 0; k < r; k++) right.push(x - off);
    if (l > 0) llog.push(-x, l);
    if (r > 0) rlog.push(x - off, r);
  }
  return total + replay(llog) + replay(rlog);
}

// Return the total cost of all n weeks.
function totalTrim(n, step, height, promise) {
  let total = before(n, step, height, promise);
  for (let i = 0; i < n; i++) total += Math.abs(height[i] - promise[i]);
  const mirror = (a) => a.map((x) => -x).reverse();
  return total + before(n, step, mirror(height), mirror(promise));
}

const n = data[0];
console.log(totalTrim(n, data[1], data.slice(2, n + 2), data.slice(n + 2)));
