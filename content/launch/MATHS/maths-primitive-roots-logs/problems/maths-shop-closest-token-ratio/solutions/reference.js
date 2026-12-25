const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// All four arguments are BigInt. Return [a, b].
function bestPair(p, q, A, B) {
  let a = 0n, b = 1n, c = 1n, d = 0n;
  let low = p, high = q;
  const least = (x, y) => (x < y ? x : y);
  while (true) {
    const na = a + c, nb = b + d;
    if (na > A || nb > B) break;
    if (low === high) return [na, nb];
    if (low > high) {
      let k = least((low - 1n) / high, (A - a) / c);
      if (d) k = least(k, (B - b) / d);
      a += k * c; b += k * d; low -= k * high;
    } else {
      let k = least((high - 1n) / low, (B - d) / b);
      if (a) k = least(k, (A - c) / a);
      c += k * a; d += k * b; high -= k * low;
    }
  }
  if (a !== 0n && (d === 0n || low * d <= high * b)) return [a, b];
  return [c, d];
}

const out = [];
for (let i = 0; i < Number(data[0]); i++) {
  const v = data.slice(1 + 4 * i, 5 + 4 * i).map(BigInt);
  out.push(bestPair(v[0], v[1], v[2], v[3]).join(" "));
}
console.log(out.join("\n"));
