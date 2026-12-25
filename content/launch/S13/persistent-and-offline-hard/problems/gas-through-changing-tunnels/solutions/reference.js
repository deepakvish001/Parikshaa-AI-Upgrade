const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// events[i] is [1, a, b], [2, i], [3, c, g] or [4, c]. Return the values of all readings.
function gasReadings(n, events) {
  const work = events.filter((e) => e[0] >= 3); // the leaks and the readings: the time line
  let size = 1;
  while (size < work.length) size *= 2;
  const block = Array.from({ length: 2 * size }, () => []);
  const spread = (t, end) => {
    // open during work[t[2]..end-1]
    let first = t[2] + size;
    let last = end + size;
    while (first < last) {
      if (first & 1) block[first++].push(t);
      if (last & 1) block[--last].push(t);
      first >>= 1;
      last >>= 1;
    }
  };
  const tunnels = [];
  let now = 0;
  for (const e of events) {
    if (e[0] === 1) tunnels.push([e[1], e[2], now]);
    else if (e[0] === 2) {
      spread(tunnels[e[1] - 1], now);
      tunnels[e[1] - 1] = null;
    } else now++;
  }
  for (const t of tunnels) if (t !== null) spread(t, now);

  const up = Int32Array.from({ length: n + 1 }, (_, i) => i);
  const many = new Int32Array(n + 1).fill(1);
  const tag = new Float64Array(n + 1); // the meter of x is the sum of the tags from x up to its root
  const hung = [];
  const readings = [];
  const root = (from) => {
    let x = from;
    while (up[x] !== x) x = up[x];
    return x;
  };
  const visit = (node, first, width) => {
    if (first >= work.length) return;
    const mark = hung.length;
    for (const t of block[node]) {
      let a = root(t[0]);
      let b = root(t[1]);
      if (a === b) continue;
      if (many[a] > many[b]) [a, b] = [b, a];
      up[a] = b;
      many[b] += many[a];
      tag[a] -= tag[b];
      hung.push(a);
    }
    if (width === 1) {
      const e = work[first];
      if (e[0] === 3) tag[root(e[1])] += e[2];
      else {
        let x = e[1];
        let meter = tag[x];
        while (up[x] !== x) {
          x = up[x];
          meter += tag[x];
        }
        readings.push(meter);
      }
    } else {
      visit(2 * node, first, width / 2);
      visit(2 * node + 1, first + width / 2, width / 2);
    }
    while (hung.length > mark) {
      const a = hung.pop();
      const b = up[a];
      tag[a] += tag[b];
      many[b] -= many[a];
      up[a] = a;
    }
  };
  visit(1, 0, size);
  return readings;
}

const [n, q] = data;
const events = [];
for (let i = 0, at = 2; i < q; i++) {
  const long = data[at] % 2 === 1 ? 3 : 2;
  events.push(data.slice(at, at + long));
  at += long;
}
console.log(gasReadings(n, events).join("\n"));
