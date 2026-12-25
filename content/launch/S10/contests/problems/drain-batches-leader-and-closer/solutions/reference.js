const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function lower(a, size, key) {
  let lo = 0;
  let hi = size;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (a[mid] < key) lo = mid + 1;
    else hi = mid;
  }
  return lo;
}

// m[0..n-1] are the memories, low and high are L and K. Return the count modulo 1000000007.
function drainPlans(m, low, high) {
  const mod = 1000000007;
  const n = m.length;
  const ways = new Array(n + 1).fill(0);
  const total = new Array(n + 1).fill(0);
  const tall = new Int32Array(n);
  const small = new Int32Array(n);
  let t = 0;
  let s = 0;
  ways[0] = 1;
  for (let end = 1; end <= n; end++) {
    const value = m[end - 1];
    while (t > 0 && m[tall[t - 1] - 1] <= value) t--;
    tall[t++] = end;
    total[t] = (total[t - 1] + ways[end - 1]) % mod;
    while (s > 0 && m[small[s - 1] - 1] > value) s--;
    const wall = s === 0 ? 0 : small[s - 1];
    small[s++] = end;
    const left = lower(tall, t, Math.max(wall + 1, end - high + 1));
    const right = lower(tall, t, end - low + 2);
    ways[end] = right > left ? (total[right] - total[left] + mod) % mod : 0;
  }
  return ways[n];
}

console.log(drainPlans(data.slice(3), data[1], data[2]));
