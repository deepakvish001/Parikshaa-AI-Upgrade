const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function factors(n) {
  const found = [];
  for (let d = 2; d * d <= n; d += d === 2 ? 1 : 2) {
    if (n % d) continue;
    let e = 0;
    while (n % d === 0) {
      n /= d;
      e++;
    }
    found.push([d, e]);
  }
  if (n > 1) found.push([n, 1]);
  return found;
}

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

// Return [s, p] for the board that starts at 1 % m and is multiplied by a.
function noticeCycle(a, m) {
  let s = 0;
  let rest = 1;
  let phi = 1;
  for (const [q, e] of factors(m)) {
    if (a % q === 0) {
      let v = 0;
      for (let b = a; b % q === 0; b /= q) v++;
      s = Math.max(s, Math.floor((e + v - 1) / v));
    } else {
      const part = q ** e;
      rest *= part;
      phi *= (part / q) * (q - 1);
    }
  }
  let order = phi;
  for (const [r] of factors(phi)) {
    while (order % r === 0 && power(a, order / r, rest) === 1 % rest) order /= r;
  }
  return [s, order];
}

const out = [];
for (let i = 0; i < data[0]; i++) out.push(noticeCycle(data[2 * i + 1], data[2 * i + 2]).join(" "));
console.log(out.join("\n"));
