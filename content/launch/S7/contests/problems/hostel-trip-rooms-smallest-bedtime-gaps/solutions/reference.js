const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// a[i] is the sleeping time of the student at place i. Return the smallest total, or -1.
function tripRooms(a) {
  const n = a.length;
  const best = new Array(n + 1).fill(Infinity);
  best[0] = 0;
  for (let i = 2; i <= n; i++) {
    const x = a[i - 1], y = a[i - 2];
    best[i] = best[i - 2] + Math.abs(x - y);
    if (i >= 3) {
      const z = a[i - 3];
      best[i] = Math.min(best[i], best[i - 3] + Math.max(x, y, z) - Math.min(x, y, z));
    }
  }
  return best[n] === Infinity ? -1 : best[n];
}

console.log(String(tripRooms(data.slice(1))));
