const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// marks is a list of pairs [s, t]; T is a BigInt. Return the number after T nights.
function dialAfter(p, a, x, T, marks) {
  const mul = (u, v) => (((u * (v >>> 15)) % p) * 32768 + u * (v & 32767)) % p;
  const power = (b, e) => {
    let r = 1 % p;
    for (; e > 0; e = Math.floor(e / 2), b = mul(b, b)) if (e % 2) r = mul(r, b);
    return r;
  };
  const order = p - 1;
  const primes = [];
  let rest = order;
  for (let q = 2; q * q <= rest; q++) {
    if (rest % q) continue;
    primes.push(q);
    while (rest % q === 0) rest /= q;
  }
  if (rest > 1) primes.push(rest);
  let g = 1;
  while (primes.some((q) => power(g, order / q) === 1)) g++;
  const k = marks.length;
  const step = Math.min(order, Math.floor(Math.sqrt(order * (2 * k + 2))) + 1);
  let size = 1;
  while (size < 2 * step) size *= 2;
  const keys = new Int32Array(size);
  const vals = new Int32Array(size);
  const slot = (y) => {
    let h = (Math.imul(y, 0x9e3779b1) >>> 7) & (size - 1);
    while (keys[h] !== 0 && keys[h] !== y) h = (h + 1) & (size - 1);
    return h;
  };
  let value = 1;
  for (let i = 0; i < step; i++) {
    const h = slot(value);
    keys[h] = value;
    vals[h] = i;
    value = mul(value, g);
  }
  const back = power(value, p - 2);
  const logOf = (y) => {
    for (let giant = 0; ; giant++) {
      const h = slot(y);
      if (keys[h] !== 0) return giant * step + vals[h];
      y = mul(y, back);
    }
  };
  const alpha = logOf(a);
  let u = alpha;
  let w = order;
  while (w) [u, w] = [w, u % w];
  const common = u;
  const length = order / common;
  u = (alpha / common) % length;
  w = length;
  let s0 = 1;
  let s1 = 0;
  while (w) {
    const q = Math.floor(u / w);
    [u, w] = [w, u - q * w];
    [s0, s1] = [s1, s0 - q * s1];
  }
  const inverse = ((s0 % length) + length) % length;
  const place = (y) => {
    const l = logOf(y);
    const c = l % common;
    const v = ((l - c) / common) % length;
    const pos = Number((BigInt(v) * BigInt(inverse)) % BigInt(length || 1));
    return [c, pos];
  };
  const where = marks.map(([s]) => place(s));
  const starts = [x, ...marks.map((m) => m[1])];
  const jump = starts.map((y) => {
    const [c, at] = place(y);
    let best = -1;
    let far = 0;
    for (let i = 0; i < k; i++) {
      if (where[i][0] !== c) continue;
      const dist = (where[i][1] - at + length) % length;
      if (best < 0 || dist < far) {
        best = i;
        far = dist;
      }
    }
    return [best, BigInt(far)];
  });
  let cur = 0;
  let seen = new Map();
  while (true) {
    const [mark, dist] = jump[cur];
    if (mark < 0 || T <= dist) break;
    if (seen.has(cur)) {
      T %= seen.get(cur) - T;
      seen = new Map();
      if (T <= dist) break;
    }
    seen.set(cur, T);
    T -= dist + 1n;
    cur = mark + 1;
  }
  return mul(starts[cur], power(a, Number(T % BigInt(order))));
}

function main() {
  const marks = [];
  for (let i = 0; i < Number(data[4]); i++) marks.push([Number(data[5 + 2 * i]), Number(data[6 + 2 * i])]);
  console.log(String(dialAfter(Number(data[0]), Number(data[1]), Number(data[2]), BigInt(data[3]), marks)));
}
main();
