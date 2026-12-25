const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// asks[j] is [e, k, x, y] with the locked start e. Return the answers in order.
function kthBooks(pages, asks) {
  const n = pages.length;
  let size = 1;
  while (size < n) size *= 2;
  const tree = new Array(2 * size);
  for (let i = 0; i < size; i++) tree[size + i] = i < n ? [pages[i]] : [];
  for (let v = size - 1; v > 0; v--) {
    const a = tree[2 * v], b = tree[2 * v + 1], c = [];
    for (let i = 0, j = 0; i < a.length || j < b.length; ) c.push(j >= b.length || (i < a.length && a[i] <= b[j]) ? a[i++] : b[j++]);
    tree[v] = c;
  }
  const below = (a, value) => {
    let lo = 0, hi = a.length;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (a[mid] < value) lo = mid + 1;
      else hi = mid;
    }
    return lo;
  };
  let last = 0;
  const out = [];
  for (let [e, k, x, y] of asks) {
    const fits = (v) => below(tree[v], y + 1) - below(tree[v], x);
    let node = (e ^ last) - 1 + size, answer = -1;
    while (true) {
      while (node % 2 === 0) node >>= 1;
      let fit = fits(node);
      if (fit >= k) {
        while (node < size) {
          node *= 2;
          fit = fits(node);
          if (fit < k) {
            k -= fit;
            node++;
          }
        }
        answer = node - size + 1;
        break;
      }
      k -= fit;
      node++;
      if ((node & (node - 1)) === 0) break;
    }
    out.push(answer);
    last = Math.max(answer, 0);
  }
  return out;
}

const n = data[0], q = data[1];
const pages = data.slice(2, 2 + n);
const asks = [];
for (let t = 0; t < q; t++) asks.push(data.slice(2 + n + 4 * t, 6 + n + 4 * t));
console.log(kthBooks(pages, asks).join("\n"));
