const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the shades of places 1..n, or an empty array if no ring is valid.
function shadeRing(n, a, b) {
  const ring = [];
  if (n === 1 || a === 1 || b === 1) {
    for (let shade = 1; shade <= n; shade++) ring.push(shade);
    return ring;
  }
  if (a * b >= n) return ring;
  for (let rem = b - 1; rem >= 0; rem--) {
    for (let shade = rem + 1; shade <= n; shade += b) ring.push(shade);
  }
  return ring;
}

const out = [];
for (let q = 0; q < data[0]; q++) {
  const ring = shadeRing(data[1 + 3 * q], data[2 + 3 * q], data[3 + 3 * q]);
  out.push(ring.length ? ring.join(" ") : "-1");
}
console.log(out.join("\n"));
