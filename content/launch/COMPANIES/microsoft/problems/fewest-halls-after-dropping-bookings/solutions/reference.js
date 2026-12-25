const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// A small binary heap of numbers, smallest on top.
function push(h, v) {
  let i = h.length;
  h.push(v);
  while (i > 0 && h[(i - 1) >> 1] > v) {
    h[i] = h[(i - 1) >> 1];
    i = (i - 1) >> 1;
  }
  h[i] = v;
}

function pop(h) {
  const top = h[0];
  const v = h.pop();
  if (h.length === 0) return top;
  let i = 0;
  while (2 * i + 1 < h.length) {
    let c = 2 * i + 1;
    if (c + 1 < h.length && h[c + 1] < h[c]) c++;
    if (h[c] >= v) break;
    h[i] = h[c];
    i = c;
  }
  h[i] = v;
  return top;
}
function fewestHalls(n, k, start, end, fixed) {
  const B = 65536;
  const order = Array.from({ length: n }, (_, i) => i).sort((x, y) => start[x] - start[y]);
  function possible(halls) {
    const running = [];
    const droppable = [];
    const dropped = new Uint8Array(n);
    let alive = 0;
    let used = 0;
    for (const i of order) {
      const s = start[i];
      while (running.length && Math.floor(running[0] / B) <= s) {
        if (!dropped[pop(running) % B]) alive--;
      }
      push(running, end[i] * B + i);
      if (!fixed[i]) push(droppable, -(end[i] * B + i));
      alive++;
      if (alive > halls) {
        if (!droppable.length || Math.floor(-droppable[0] / B) <= s || used === k) return false;
        dropped[-pop(droppable) % B] = 1;
        used++;
        alive--;
      }
    }
    return true;
  }
  let low = 0;
  let high = n;
  while (low < high) {
    const mid = (low + high) >> 1;
    if (possible(mid)) high = mid;
    else low = mid + 1;
  }
  return low;
}

const n = data[0];
const start = [];
const end = [];
const fixed = [];
for (let i = 0; i < n; i++) {
  start.push(data[2 + 3 * i]);
  end.push(data[3 + 3 * i]);
  fixed.push(data[4 + 3 * i]);
}
console.log(fewestHalls(n, data[1], start, end, fixed));
