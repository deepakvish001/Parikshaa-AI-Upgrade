const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return q pairs [inside, partly].
function lampRings(n, q, cx, cy, x, y, r, radius) {
  const full = new Float64Array(n);
  const near = new Float64Array(n);
  for (let i = 0; i < n; i++) {
    const dx = BigInt(x[i] - cx), dy = BigInt(y[i] - cy);
    const square = dx * dx + dy * dy;
    let up = Math.floor(Math.sqrt(Number(square)));
    while (BigInt(up) * BigInt(up) > square) up--;
    while (BigInt(up) * BigInt(up) < square) up++;
    full[i] = up + r[i];
    near[i] = up - r[i];
  }
  full.sort();
  near.sort();
  const upTo = (a, limit) => {
    let low = 0, high = a.length;
    while (low < high) {
      const mid = (low + high) >> 1;
      if (a[mid] <= limit) low = mid + 1;
      else high = mid;
    }
    return low;
  };
  return radius.map((R) => {
    const inside = upTo(full, R);
    return [inside, upTo(near, R) - inside];
  });
}

const [n, q, cx, cy] = data;
const x = [], y = [], r = [];
for (let i = 0; i < n; i++) {
  x.push(data[4 + 3 * i]);
  y.push(data[5 + 3 * i]);
  r.push(data[6 + 3 * i]);
}
const radius = data.slice(4 + 3 * n);
console.log(lampRings(n, q, cx, cy, x, y, r, radius).map((p) => p.join(" ")).join("\n"));
