const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// h[0..n-1] are the tent heights. Return the number of pairs that can be joined.
function countRopes(n, h) {
  const tents = [];
  const order = new Int32Array(n);
  for (let i = 0; i < n; i++) {
    tents.push([h[i] + i, i - h[i]]);
    order[i] = i - h[i];
  }
  tents.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  order.sort();
  const tree = new Int32Array(n + 1);
  let pairs = 0;
  for (const [, low] of tents) {
    let lo = 0;
    let hi = n;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (order[mid] < low) lo = mid + 1;
      else hi = mid;
    }
    const r = lo + 1;
    for (let x = r; x > 0; x &= x - 1) pairs += tree[x];
    for (let x = r; x <= n; x += x & -x) tree[x]++;
  }
  return pairs;
}

const n = data[0];
console.log(String(countRopes(n, data.slice(1, n + 1))));
