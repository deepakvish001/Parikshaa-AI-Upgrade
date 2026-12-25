function root(x) {
  let r = Math.floor(Math.sqrt(x));
  while (r * r > x) r--;
  while ((r + 1) * (r + 1) <= x) r++;
  return r;
}

// ordered triples with product at most m, counted from sorted ones
function triples(m) {
  let found = 0;
  for (let a = 1; a * a * a <= m; a++) {
    const q = Math.floor(m / a), r = root(q);
    let inner = 0;
    for (let b = a + 1; b <= r; b++) inner += Math.floor(q / b) - b;
    found += 6 * inner + 3 * (Math.floor(q / a) - a) + 3 * (r - a) + 1;
  }
  return found;
}

// Return the total number of lit cells over all boxes with a * b * c <= n, as a BigInt.
function litCells(n) {
  const twice = (x) => BigInt(x) * BigInt(x + 1);
  let total = 0n;
  for (let a = 1; a * a * a <= n; a++) {
    const q = Math.floor(n / a), r = root(q);
    let small = 0, big = 0n;
    for (let b = a + 1; b <= r; b++) {
      const c = Math.floor(q / b);
      small += 2 * (a + b) * (c - b) - b * (b + 1);
      big += twice(c);
    }
    const d = Math.floor(q / a);
    small += 2 * a * (d - a) - (a * (a + 1)) / 2;
    big += twice(d) / 2n;
    small += (r - a) * a + r * (r + 1) - a * (a + 1) + a;
    total += 3n * (BigInt(small) + big);
  }
  const top = root(n);
  const phi = Array.from({ length: top + 1 }, (_, i) => i);
  for (let p = 2; p <= top; p++) {
    if (phi[p] !== p) continue;
    for (let j = p; j <= top; j += p) phi[j] -= phi[j] / p;
  }
  let gcds = 0;
  for (let g = 1; g <= top; g++) gcds -= 3 * phi[g] * triples(Math.floor(n / (g * g)));
  for (let g = 1; g * g * g <= n; g++) gcds += phi[g] * triples(Math.floor(n / (g * g * g)));
  return total + BigInt(gcds);
}

console.log(litCells(Number(require("fs").readFileSync(0, "utf8"))).toString());
