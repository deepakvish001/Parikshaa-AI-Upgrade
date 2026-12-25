const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function countRuns(C, K, w) {
  const n = w.length;
  const value = (i) => (2 * w[i] <= C ? w[i] : C - w[i]);
  const heavy = (i) => (2 * w[i] <= C ? 0 : 1);
  const order = w.map((_, i) => i).sort((a, b) => value(a) - value(b) || heavy(a) - heavy(b));
  const place = new Int32Array(n);
  order.forEach((i, at) => (place[i] = at));
  let size = 1;
  while (size < n) size *= 2;
  const opened = new Int32Array(2 * size), closed = new Int32Array(2 * size), matched = new Int32Array(2 * size);
  const put = (i, present) => {
    let node = size + place[i];
    opened[node] = heavy(i) ? 0 : present;
    closed[node] = heavy(i) ? present : 0;
    for (node >>= 1; node > 0; node >>= 1) {
      const a = 2 * node, b = a + 1;
      const m = Math.min(opened[a], closed[b]);
      opened[node] = opened[a] - m + opened[b];
      closed[node] = closed[a] + closed[b] - m;
      matched[node] = matched[a] + matched[b] + m;
    }
  };
  let total = 0, left = 0;
  for (let right = 0; right < n; right++) {
    put(right, 1);
    while (matched[1] + closed[1] + ((opened[1] + 1) >> 1) > K) put(left++, 0);
    total += right - left + 1;
  }
  return total;
}

console.log(String(countRuns(data[1], data[2], data.slice(3))));
