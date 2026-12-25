const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
// a min-heap; the left side stores negated values
function push(h, value) {
  let i = h.length;
  h.push(value);
  while (i > 0 && h[(i - 1) >> 1] > value) {
    h[i] = h[(i - 1) >> 1];
    i = (i - 1) >> 1;
  }
  h[i] = value;
}

function pop(h) {
  const value = h.pop();
  const size = h.length;
  let i = 0;
  while (2 * i + 1 < size) {
    let c = 2 * i + 1;
    if (c + 1 < size && h[c + 1] < h[c]) c++;
    if (h[c] >= value) break;
    h[i] = h[c];
    i = c;
  }
  if (size > 0) h[i] = value;
}

function minShift(x, lo, hi) {
  const left = [];
  const right = [];
  let addLeft = 0;
  let addRight = 0;
  let cost = 0;
  for (let i = 0; i < x.length; i++) {
    if (i > 0) {
      addLeft += lo[i - 1];
      addRight += hi[i - 1];
    }
    const p = x[i];
    if (left.length > 0 && p < -left[0] + addLeft) {
      const top = -left[0] + addLeft;
      pop(left);
      push(left, -(p - addLeft));
      push(left, -(p - addLeft));
      push(right, top - addRight);
      cost += top - p;
    } else if (right.length > 0 && p > right[0] + addRight) {
      const top = right[0] + addRight;
      pop(right);
      push(right, p - addRight);
      push(right, p - addRight);
      push(left, -(top - addLeft));
      cost += p - top;
    } else {
      push(left, -(p - addLeft));
      push(right, p - addRight);
    }
  }
  return cost;
}

const n = data[0];
const x = data.slice(1, n + 1);
const lo = [];
const hi = [];
for (let i = 0; i + 1 < n; i++) {
  lo.push(data[n + 1 + 2 * i]);
  hi.push(data[n + 2 + 2 * i]);
}
console.log(String(minShift(x, lo, hi)));
