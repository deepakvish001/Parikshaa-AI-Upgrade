// JavaScript has no priority queue, so this is a small binary max-heap. Weights reach 10^12,
// below 2^53, so a plain Number holds every weight and every difference exactly.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
const h = new Float64Array(n + 1);
let hs = n;
for (let i = 0; i < n; i++) h[i] = Number(data[1 + i]);
function down(c) {
  for (;;) {
    const l = 2 * c + 1, r = l + 1;
    let s = c;
    if (l < hs && h[l] > h[s]) s = l;
    if (r < hs && h[r] > h[s]) s = r;
    if (s === c) return;
    const t = h[c]; h[c] = h[s]; h[s] = t;
    c = s;
  }
}
function push(v) {
  let c = hs++;
  h[c] = v;
  while (c > 0 && h[c] > h[(c - 1) >> 1]) {
    const p = (c - 1) >> 1;
    const t = h[c]; h[c] = h[p]; h[p] = t;
    c = p;
  }
}
function pop() {
  const top = h[0];
  h[0] = h[--hs];
  down(0);
  return top;
}
for (let i = (n >> 1) - 1; i >= 0; i--) down(i);
let smashes = 0;
while (hs >= 2) {
  const x = pop(), y = pop();
  smashes++;
  if (x !== y) push(x - y);
}
process.stdout.write(`${hs ? h[0] : 0} ${smashes}\n`);
