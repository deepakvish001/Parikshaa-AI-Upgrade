const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Booking i pairs assistant a[i] with customer c[i]. Return a slot (1..d) for each booking.
function assignSlots(n, d, a, c) {
  const m = n * d;
  const slot = new Array(m).fill(0);
  const used = new Uint8Array(m);
  const head = new Int32Array(2 * n);
  const next = new Int32Array(2 * m);
  const item = new Int32Array(2 * m);
  const split = (edges, degree, low) => {
    if (degree === 1) {
      for (const e of edges) slot[e] = low;
      return;
    }
    head.fill(-1);
    let items = 0;
    for (const e of edges) {
      used[e] = 0;
      for (const v of [a[e] - 1, n + c[e] - 1]) {
        item[items] = e;
        next[items] = head[v];
        head[v] = items++;
      }
    }
    const halves = [[], []];
    for (let start = 0; start < 2 * n; start++) {
      let at = start;
      let side = 0;
      while (true) {
        while (head[at] >= 0 && used[item[head[at]]]) head[at] = next[head[at]];
        if (head[at] < 0) break;
        const e = item[head[at]];
        used[e] = 1;
        halves[side].push(e);
        side ^= 1;
        at ^= (a[e] - 1) ^ (n + c[e] - 1);
      }
    }
    split(halves[0], degree / 2, low);
    split(halves[1], degree / 2, low + degree / 2);
  };
  split(Array.from({ length: m }, (_, i) => i), d, 1);
  return slot;
}

const n = data[0];
const d = data[1];
const a = [];
const c = [];
for (let i = 0; i < n * d; i++) {
  a.push(data[2 + 2 * i]);
  c.push(data[3 + 2 * i]);
}
console.log(assignSlots(n, d, a, c).join(" "));
