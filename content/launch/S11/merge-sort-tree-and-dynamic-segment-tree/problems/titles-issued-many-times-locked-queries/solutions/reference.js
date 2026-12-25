const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// asks[j] is a locked pair [x, y]. Return the answers in order.
function popularTitles(titles, m, asks) {
  const n = titles.length;
  let size = 1;
  while (size < n) size *= 2;
  const enough = new Array(2 * size), more = new Array(2 * size);
  for (let v = 0; v < 2 * size; v++) enough[v] = [], more[v] = [];
  const where = new Map();
  for (let i = 1; i <= n; i++) {
    if (!where.has(titles[i - 1])) where.set(titles[i - 1], []);
    const at = where.get(titles[i - 1]);
    at.push(i);
    const k = at.length;
    enough[size + i - 1] = [k >= m ? at[k - m] : 0];
    more[size + i - 1] = [k > m ? at[k - m - 1] : 0];
  }
  const join = (a, b) => {
    const c = [];
    for (let i = 0, j = 0; i < a.length || j < b.length; ) c.push(j >= b.length || (i < a.length && a[i] <= b[j]) ? a[i++] : b[j++]);
    return c;
  };
  for (let v = size - 1; v > 0; v--) {
    enough[v] = join(enough[2 * v], enough[2 * v + 1]);
    more[v] = join(more[2 * v], more[2 * v + 1]);
  }
  const atLeast = (a, value) => {
    let lo = 0, hi = a.length;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (a[mid] < value) lo = mid + 1;
      else hi = mid;
    }
    return a.length - lo;
  };
  let last = 0;
  const out = [];
  for (const [x, y] of asks) {
    const l = x ^ last, r = y ^ last;
    last = 0;
    for (let a = l - 1 + size, b = r + size; a < b; a >>= 1, b >>= 1) {
      if (a & 1) {
        last += atLeast(enough[a], l) - atLeast(more[a], l);
        a++;
      }
      if (b & 1) {
        --b;
        last += atLeast(enough[b], l) - atLeast(more[b], l);
      }
    }
    out.push(last);
  }
  return out;
}

const n = data[0], q = data[1], m = data[2];
const titles = data.slice(3, 3 + n);
const asks = [];
for (let t = 0; t < q; t++) asks.push(data.slice(3 + n + 2 * t, 5 + n + 2 * t));
console.log(popularTitles(titles, m, asks).join("\n"));
