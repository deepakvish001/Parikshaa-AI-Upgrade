const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the k-th smallest dist[i] / speed[j].
function kthTime(dist, speed, k) {
  const near = Int32Array.from(dist).sort();
  let low = 0, high = 0;
  for (const s of speed) high = Math.max(high, near[near.length - 1] / s);
  for (let it = 0; it < 60; it++) {
    const mid = (low + high) / 2;
    let pairs = 0;
    for (const s of speed) {
      const reach = mid * s;
      let a = 0, b = near.length;
      while (a < b) {
        const c = (a + b) >> 1;
        if (near[c] <= reach) a = c + 1;
        else b = c;
      }
      pairs += a;
    }
    if (pairs >= k) high = mid;
    else low = mid;
  }
  return high;
}

const [n, m, k] = data;
console.log(kthTime(data.slice(3, 3 + n), data.slice(3 + n, 3 + n + m), k).toFixed(9));
