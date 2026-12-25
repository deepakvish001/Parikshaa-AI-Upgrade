const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// p[i] for i = 1..n is the seat after seat i. Return the whistles or -1.
function firstWhistle(p, a, b) {
  const loop = (start) => {
    const seats = [start];
    for (let x = p[start]; x !== start; x = p[x]) seats.push(x);
    return seats;
  };
  const first = loop(a);
  const size1 = first.length;
  const gap = first.indexOf(b);
  if (gap >= 0) {
    for (let t = 0; t < size1; t++) if (Math.abs(first[t] - first[(t + gap) % size1]) === 1) return t;
    return -1;
  }
  const second = loop(b);
  const size2 = second.length;
  const where = new Int32Array(p.length + 1).fill(-1);
  second.forEach((seat, i) => { where[seat] = i; });
  let g = size1;
  let rest = size2;
  while (rest) [g, rest] = [rest, g % rest];
  const mod = size2 / g;
  let r0 = mod;
  let r1 = (size1 / g) % mod;
  let s0 = 0;
  let s1 = 1;
  while (r1) {
    const q = Math.floor(r0 / r1);
    [r0, r1] = [r1, r0 - q * r1];
    [s0, s1] = [s1, s0 - q * s1];
  }
  const inverse = ((s0 % mod) + mod) % mod;
  let best = -1;
  for (let u = 0; u < size1; u++) {
    for (const y of [first[u] - 1, first[u] + 1]) {
      if (y < 0 || where[y] < 0) continue;
      const diff = where[y] - u;
      if (diff % g !== 0) continue;
      const k = Number((BigInt(((diff / g) % mod + mod) % mod) * BigInt(inverse)) % BigInt(mod));
      const t = u + size1 * k;
      if (best < 0 || t < best) best = t;
    }
  }
  return best;
}

const [, a, b] = data;
console.log(String(firstWhistle([0, ...data.slice(3)], a, b)));
