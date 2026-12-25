const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the smallest possible sum of gaps around the ring.
function leastGaps(l, r) {
  const n = l.length;
  let s = 0;
  for (let i = 1; i < n; i++) if (l[i] > l[s]) s = i;
  let price = l[s], total = 0;
  for (let t = 1; t < n; t++) {
    const i = (s + t) % n;
    const nxt = Math.min(Math.max(price, l[i]), r[i]);
    total += Math.abs(nxt - price);
    price = nxt;
  }
  return total + Math.abs(price - l[s]);
}

const l = [], r = [];
for (let i = 0; i < data[0]; i++) {
  l.push(data[1 + 2 * i]);
  r.push(data[2 + 2 * i]);
}
console.log(String(leastGaps(l, r)));
