const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the smallest total number of minutes.
function leastMinutes(t, l, r) {
  const n = t.length;
  let total = 0, forward = true, backward = true, gap = Infinity;
  for (let i = 0; i < n; i++) {
    const first = l[(i + 1) % n], second = r[i];
    total += t[i] + Math.min(first, second);
    if (first >= second) forward = false;
    if (second >= first) backward = false;
    gap = Math.min(gap, Math.abs(first - second));
  }
  if (forward || backward) total += gap;
  return total;
}

const n = data[0];
const t = [], l = [], r = [];
for (let i = 0; i < n; i++) {
  t.push(data[1 + 3 * i]);
  l.push(data[2 + 3 * i]);
  r.push(data[3 + 3 * i]);
}
console.log(String(leastMinutes(t, l, r)));
