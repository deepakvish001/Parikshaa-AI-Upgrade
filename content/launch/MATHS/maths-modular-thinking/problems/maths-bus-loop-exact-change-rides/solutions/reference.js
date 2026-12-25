const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the number of rides with a total divisible by k.
function countRides(k, c) {
  const n = c.length;
  const pre = new Array(2 * n + 1).fill(0);
  for (let j = 0; j < 2 * n; j++) pre[j + 1] = (((pre[j] + c[j % n]) % k) + k) % k;
  const window = new Map();
  const add = (r, by) => window.set(r, (window.get(r) || 0) + by);
  for (let j = 1; j <= n; j++) add(pre[j], 1);
  let rides = 0;
  for (let s = 0; s < n; s++) {
    rides += window.get(pre[s]) || 0;
    add(pre[s + 1], -1);
    if (s + n + 1 <= 2 * n) add(pre[s + n + 1], 1);
  }
  return rides;
}

const [n, k] = data;
console.log(String(countRides(k, data.slice(2, 2 + n))));
