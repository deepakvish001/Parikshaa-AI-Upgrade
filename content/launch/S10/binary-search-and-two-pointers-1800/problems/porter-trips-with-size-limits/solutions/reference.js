const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// w holds n weights. Return the smallest strain or -1.
function lightestLimit(n, k, a, b, w) {
  const pre = new Int32Array(n + 1);
  for (let i = 0; i < n; i++) pre[i + 1] = pre[i] + w[i];
  const trips = new Int32Array(n + 1), queue = new Int32Array(n + 1);
  const possible = (limit) => {
    const none = n + 1;
    trips.fill(none);
    trips[0] = 0;
    let head = 0, tail = 0, light = 0;
    for (let i = 1; i <= n; i++) {
      const j = i - a;
      if (j >= 0 && trips[j] < none) {
        while (tail > head && trips[queue[tail - 1]] >= trips[j]) tail--;
        queue[tail++] = j;
      }
      while (pre[i] - pre[light] > limit) light++;
      const low = Math.max(light, i - b);
      while (tail > head && queue[head] < low) head++;
      if (tail > head) trips[i] = trips[queue[head]] + 1;
    }
    return trips[n] <= k;
  };
  if (!possible(pre[n])) return -1;
  let lo = 1, hi = pre[n];
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (possible(mid)) hi = mid;
    else lo = mid + 1;
  }
  return lo;
}

const [n, k, a, b] = data;
console.log(lightestLimit(n, k, a, b, data.slice(4)));
