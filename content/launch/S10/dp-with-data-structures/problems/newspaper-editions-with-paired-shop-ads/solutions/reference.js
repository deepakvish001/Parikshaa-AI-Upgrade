function maxPairs(n, a) {
  let size = 1;
  while (size < n) size *= 2;
  const top = new Int32Array(2 * size).fill(-1000000000);
  const add = new Int32Array(2 * size);
  const pull = (node) => {
    for (node >>= 1; node > 0; node >>= 1) top[node] = Math.max(top[2 * node], top[2 * node + 1]) + add[node];
  };
  const rangeAdd = (lo, hi, delta) => {
    let l = lo + size, r = hi + size;
    const first = l, final = r - 1;
    for (; l < r; l >>= 1, r >>= 1) {
      if (l & 1) { top[l] += delta; add[l] += delta; l++; }
      if (r & 1) { --r; top[r] += delta; add[r] += delta; }
    }
    pull(first);
    pull(final);
  };
  const last = new Int32Array(n + 1), previous = new Int32Array(n + 1);
  let best = 0;
  for (let i = 1; i <= n; i++) {
    top[size + i - 1] = best;
    pull(size + i - 1);
    const shop = a[i - 1];
    const p1 = last[shop], p2 = p1 === 0 ? 0 : previous[p1], p3 = p2 === 0 ? 0 : previous[p2];
    if (p1 > 0) rangeAdd(p2, p1, 1);
    if (p2 > 0) rangeAdd(p3, p2, -1);
    previous[i] = p1;
    last[shop] = i;
    best = top[1];
  }
  return best;
}

function main() {
  const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
  console.log(String(maxPairs(data[0], data.slice(1))));
}

main();
