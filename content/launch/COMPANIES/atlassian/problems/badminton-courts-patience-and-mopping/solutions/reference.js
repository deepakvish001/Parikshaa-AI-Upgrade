const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the court of each group (0 = goes home). a, d, p are arrays of length n.
function assignCourts(n, k, c, a, d, p) {
  const less = (x, y) => x[0] < y[0] || (x[0] === y[0] && x[1] < y[1]);
  const push = (h, v) => {
    let i = h.length;
    h.push(v);
    while (i > 0) {
      const up = (i - 1) >> 1;
      if (!less(v, h[up])) break;
      h[i] = h[up];
      i = up;
    }
    h[i] = v;
  };
  const pop = (h) => {
    const top = h[0];
    const last = h.pop();
    if (h.length) {
      let i = 0;
      while (2 * i + 1 < h.length) {
        let child = 2 * i + 1;
        if (child + 1 < h.length && less(h[child + 1], h[child])) child++;
        if (!less(h[child], last)) break;
        h[i] = h[child];
        i = child;
      }
      h[i] = last;
    }
    return top;
  };
  const free = [];
  const busy = [];
  for (let j = 1; j <= k; j++) push(free, [0, j]);
  const result = [];
  for (let i = 0; i < n; i++) {
    while (busy.length && busy[0][0] <= a[i]) push(free, [0, pop(busy)[1]]);
    let court = 0;
    let start = a[i];
    if (free.length) court = pop(free)[1];
    else if (busy[0][0] - a[i] <= p[i]) [start, court] = pop(busy);
    if (court) push(busy, [start + d[i] + c, court]);
    result.push(court);
  }
  return result;
}

const [n, k, c] = data;
const a = [], d = [], p = [];
for (let i = 0; i < n; i++) {
  a.push(data[3 + 3 * i]);
  d.push(data[4 + 3 * i]);
  p.push(data[5 + 3 * i]);
}
console.log(assignCourts(n, k, c, a, d, p).join(" "));
