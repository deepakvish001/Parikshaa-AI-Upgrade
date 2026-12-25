const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

class Heap {
  constructor() {
    this.a = [];
  }
  push(x) {
    const a = this.a;
    let v = a.length;
    a.push(x);
    while (v > 0 && a[(v - 1) >> 1] > x) {
      a[v] = a[(v - 1) >> 1];
      v = (v - 1) >> 1;
    }
    a[v] = x;
  }
  pop() {
    const a = this.a;
    const top = a[0], x = a.pop();
    if (a.length === 0) return top;
    let v = 0;
    while (2 * v + 1 < a.length) {
      let c = 2 * v + 1;
      if (c + 1 < a.length && a[c + 1] < a[c]) c++;
      if (a[c] >= x) break;
      a[v] = a[c];
      v = c;
    }
    a[v] = x;
    return top;
  }
}

// windows[i] = [l, r] of a crystal. Return M and a string of n characters '0' and '1'.
function closableDays(n, windows) {
  const B = 1 << 20;
  const opens = Array.from({ length: n + 2 }, () => []);
  windows.forEach(([l], i) => opens[l].push(i));
  const grows = new Int32Array(n + 1).fill(-1); // the crystal of each day, -1 for an empty day
  const ready = new Heap();
  for (let day = 1; day <= n; day++) {
    for (const i of opens[day]) ready.push(windows[i][1] * B + i);
    while (ready.a.length && Math.floor(ready.a[0] / B) < day) ready.pop();
    if (ready.a.length) grows[day] = ready.pop() % B;
  }
  const busy = [];
  for (let d = 1; d <= n; d++) if (grows[d] >= 0) busy.push([windows[grows[d]][0], d]);
  busy.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  let size = 1;
  while (size < busy.length) size *= 2;
  const last = new Int32Array(2 * size); // largest r in the block, 0 once a crystal is taken out
  busy.forEach(([, d], j) => {
    last[size + j] = windows[grows[d]][1];
  });
  for (let v = size - 1; v; v--) last[v] = Math.max(last[2 * v], last[2 * v + 1]);
  const harmless = new Array(n + 1).fill("0");
  const stack = [];
  for (let d = 1; d <= n; d++) {
    if (grows[d] < 0) {
      harmless[d] = "1";
      stack.push(d);
    }
  }
  while (stack.length) {
    const f = stack.pop();
    while (last[1] >= f) {
      let v = 1;
      while (v < size) {
        v *= 2;
        if (last[v] < f) v++;
      }
      const [l, d] = busy[v - size];
      if (l > f) break;
      harmless[d] = "1";
      stack.push(d);
      last[v] = 0;
      for (v >>= 1; v; v >>= 1) last[v] = Math.max(last[2 * v], last[2 * v + 1]);
    }
  }
  return [busy.length, harmless.slice(1).join("")];
}

const [n, m] = data;
const windows = [];
for (let i = 0; i < m; i++) windows.push([data[2 + 2 * i], data[3 + 2 * i]]);
console.log(closableDays(n, windows).join("\n"));
