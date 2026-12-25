const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// a has n values around a ring. Return the smallest number of minutes.
function minMinutes(n, k, a) {
  if (n === 1) return a[0];
  const busy = Math.min(k, Math.floor(n / 2));
  let best = 0;
  let total = 0;
  for (let i = 0; i < n; i++) {
    best = Math.max(best, a[i] + a[(i + 1) % n]);
    total += a[i];
  }
  return Math.max(best, Math.ceil(total / busy));
}

const n = data[0];
console.log(String(minMinutes(n, data[1], data.slice(2, 2 + n))));
