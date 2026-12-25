const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// (x * y) % m without losing digits, for m up to 2^30
function mul(x, y, m) {
  return (((x * (y >>> 16)) % m) * 65536 + x * (y & 65535)) % m;
}

function power(b, e, m) {
  let r = 1 % m;
  b %= m;
  while (e > 0) {
    if (e % 2 === 1) r = mul(r, b, m);
    b = mul(b, b, m);
    e = Math.floor(e / 2);
  }
  return r;
}

// one y with y*y = d (mod p); d is a non-zero square and p is odd
function squareRoot(d, p) {
  let q = p - 1;
  let order = 0;
  while (q % 2 === 0) {
    q /= 2;
    order++;
  }
  let z = 2;
  while (power(z, (p - 1) / 2, p) !== p - 1) z++;
  let c = power(z, q, p);
  let t = power(d, q, p);
  let r = power(d, (q + 1) / 2, p);
  while (t !== 1) {
    let i = 0;
    for (let u = t; u !== 1; i++) u = mul(u, u, p);
    const g = power(c, 2 ** (order - i - 1), p);
    order = i;
    c = mul(g, g, p);
    t = mul(t, c, p);
    r = mul(r, g, p);
  }
  return r;
}

// Return [-1] if every token wins, else [count, tokens in increasing order].
function freeTokens(a, b, c, p) {
  if (a === 0 && b === 0 && c === 0) return [-1];
  let roots = [];
  if (p === 2) {
    roots = [0, 1].filter((x) => (a * x + b * x + c) % 2 === 0);
  } else if (a === 0) {
    if (b !== 0) roots = [mul((p - c) % p, power(b, p - 2, p), p)];
  } else {
    const d = (mul(b, b, p) - mul(4 % p, mul(a, c, p), p) + p) % p;
    const half = power(2 * a, p - 2, p);
    if (d === 0) {
      roots = [mul((p - b) % p, half, p)];
    } else if (power(d, (p - 1) / 2, p) === 1) {
      const r = squareRoot(d, p);
      roots = [mul((r - b + p) % p, half, p), mul((2 * p - r - b) % p, half, p)];
      roots.sort((x, y) => x - y);
    }
  }
  return [roots.length, ...roots];
}

const out = [];
for (let i = 0; i < data[0]; i++) out.push(freeTokens(...data.slice(4 * i + 1, 4 * i + 5)).join(" "));
console.log(out.join("\n"));
