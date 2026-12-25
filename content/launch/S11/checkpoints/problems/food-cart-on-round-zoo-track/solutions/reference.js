const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the minute by which every hungry enclosure has food, or -1.
function lastFed(n, k, hungry) {
  let a = k % n;
  let b = n;
  let u = 1;
  let v = 0;
  while (b) {
    const q = Math.floor(a / b);
    [a, b] = [b, a - q * b];
    [u, v] = [v, u - q * v];
  }
  const g = a;
  const size = n / g;
  const inverse = BigInt(((u % size) + size) % size);
  const big = BigInt(size);
  let best = 0;
  for (const x of hungry) {
    if (x % g) return -1;
    const t = Number((BigInt(x / g) * inverse) % big);
    if (t > best) best = t;
  }
  return best;
}

console.log(lastFed(data[0], data[1], data.slice(3, 3 + data[2])));
