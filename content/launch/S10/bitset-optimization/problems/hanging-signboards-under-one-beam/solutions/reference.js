const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function heaviestLoad(c, p, w) {
  const n = p.length;
  const words = (c >>> 5) + 1;
  const under = Array.from({ length: n + 1 }, () => []);
  p.forEach((parent, i) => under[parent].push(i + 1));
  const order = [];
  const todo = under[0].slice().reverse();
  while (todo.length) {
    const board = todo.pop();
    order.push(board);
    for (let i = under[board].length - 1; i >= 0; i--) todo.push(under[board][i]);
  }
  const size = new Array(n + 1).fill(1);
  for (let board = n; board >= 1; board--) size[p[board - 1]] += size[board];
  const reach = new Array(n + 1).fill(null);
  const at = (place) => reach[place] || (reach[place] = new Uint32Array(words));
  at(0)[0] = 1;
  for (let place = 0; place < n; place++) {
    const board = order[place];
    const s = w[board - 1];
    const q = s >>> 5;
    const r = s & 31;
    const totals = at(place);
    const taken = at(place + 1);
    for (let k = q; k < words; k++) {
      let v = totals[k - q] << r;
      if (r > 0 && k > q) v |= totals[k - q - 1] >>> (32 - r);
      taken[k] |= v;
    }
    const skipped = at(place + size[board]);
    for (let k = 0; k < words; k++) skipped[k] |= totals[k];
    reach[place] = null;
  }
  const last = at(n);
  let best = c;
  while (((last[best >>> 5] >>> (best & 31)) & 1) === 0) best--;
  return best;
}

const p = [];
const w = [];
for (let i = 0; i < data[0]; i++) {
  p.push(data[2 + 2 * i]);
  w.push(data[3 + 2 * i]);
}
console.log(heaviestLoad(data[1], p, w));
