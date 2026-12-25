const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// events[i] is [1, i, x] or [2, l, r]. Return the answers of type 2.
function seriesCounts(start, events) {
  const year = start.slice();
  const now = start.slice();
  const asks = [];
  const swaps = [];
  for (const [kind, a, b] of events) {
    if (kind === 1) {
      swaps.push([a - 1, now[a - 1], b]);
      now[a - 1] = b;
    } else {
      asks.push([a - 1, b - 1, swaps.length, asks.length]);
    }
  }
  const B = Math.max(1, Math.floor(Math.pow(year.length, 2 / 3)));
  asks.sort((a, b) => {
    const al = Math.floor(a[0] / B), bl = Math.floor(b[0] / B);
    if (al !== bl) return al - bl;
    const ar = Math.floor(a[1] / B), br = Math.floor(b[1] / B);
    if (ar !== br) return ar - br;
    return ar % 2 ? b[2] - a[2] : a[2] - b[2];
  });
  const have = new Int32Array(100002);
  const out = new Array(asks.length);
  let series = 0, l = 0, r = -1, t = 0;
  const add = (y) => {
    if (have[y]++ === 0) series += 1 - (have[y - 1] > 0) - (have[y + 1] > 0);
  };
  const drop = (y) => {
    if (--have[y] === 0) series -= 1 - (have[y - 1] > 0) - (have[y + 1] > 0);
  };
  const put = (pos, y) => {
    if (pos >= l && pos <= r) {
      drop(year[pos]);
      add(y);
    }
    year[pos] = y;
  };
  for (const [al, ar, at, id] of asks) {
    while (l > al) add(year[--l]);
    while (r < ar) add(year[++r]);
    while (l < al) drop(year[l++]);
    while (r > ar) drop(year[r--]);
    while (t < at) {
      put(swaps[t][0], swaps[t][2]);
      t++;
    }
    while (t > at) {
      t--;
      put(swaps[t][0], swaps[t][1]);
    }
    out[id] = series;
  }
  return out;
}

const n = data[0], q = data[1];
const year = data.slice(2, 2 + n);
const events = [];
for (let i = 0, at = 2 + n; i < q; i++, at += 3) events.push([data[at], data[at + 1], data[at + 2]]);
console.log(seriesCounts(year, events).join("\n"));
