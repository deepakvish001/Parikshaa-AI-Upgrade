const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// a min heap of [key, have]
function push(h, key, have) {
  let i = h.length;
  h.push(null);
  while (i && h[(i - 1) >> 1][0] > key) {
    h[i] = h[(i - 1) >> 1];
    i = (i - 1) >> 1;
  }
  h[i] = [key, have];
}

function pop(h) {
  const top = h[0];
  const last = h.pop();
  if (h.length) {
    let i = 0;
    for (;;) {
      let c = 2 * i + 1;
      if (c >= h.length) break;
      if (c + 1 < h.length && h[c + 1][0] < h[c][0]) c++;
      if (h[c][0] >= last[0]) break;
      h[i] = h[c];
      i = c;
    }
    h[i] = last;
  }
  return top;
}

function cheapestShift(a, w, l, r) {
  const left = [], right = [];
  let addLeft = 0, addRight = 0, cost = 0;
  for (let i = 0; i < a.length; i++) {
    if (i) {
      addLeft += l[i - 1];
      addRight += r[i - 1];
    }
    const x = a[i];
    push(left, -(x - addLeft), w[i]);
    let need = w[i];
    while (need > 0) {
      const [key, have] = pop(left);
      const top = -key + addLeft;
      const take = Math.min(have, need);
      cost += take * (top - x);
      push(right, top - addRight, take);
      if (have > take) push(left, key, have - take);
      need -= take;
    }
    push(right, x - addRight, w[i]);
    need = w[i];
    while (need > 0) {
      const [key, have] = pop(right);
      const bottom = key + addRight;
      const take = Math.min(have, need);
      cost += take * (x - bottom);
      push(left, -(bottom - addLeft), take);
      if (have > take) push(right, key, have - take);
      need -= take;
    }
  }
  return cost;
}

const n = data[0];
const a = [], w = [], l = [], r = [];
for (let i = 0; i < n; i++) {
  a.push(data[1 + 2 * i]);
  w.push(data[2 + 2 * i]);
}
for (let i = 0; i + 1 < n; i++) {
  l.push(data[1 + 2 * n + 2 * i]);
  r.push(data[2 + 2 * n + 2 * i]);
}
console.log(String(cheapestShift(a, w, l, r)));
