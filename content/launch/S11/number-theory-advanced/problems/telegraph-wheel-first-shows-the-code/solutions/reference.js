const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// a holds the k multipliers of the tape. Return the first second showing b, or -1.
function firstSecond(p, k, b, a) {
  const mul = (x, y) => (((x * (y >>> 16)) % p) * 65536 + x * (y & 65535)) % p;
  const power = (x, e) => {
    let r = 1 % p;
    for (; e > 0; e >>= 1, x = mul(x, x)) if (e & 1) r = mul(r, x);
    return r;
  };
  let turn = 1;
  let target = b;
  const row = new Int32Array(k);
  for (let r = 0; r < k; r++) {
    row[r] = target;
    turn = mul(turn, a[r]);
    target = mul(target, power(a[r], p - 2));
  }
  const m = Math.floor(Math.sqrt(Math.floor(p / k))) + 1;
  const back = power(turn, p - 2);
  const mask = (1 << 23) - 1;
  const key = new Int32Array(mask + 1);
  const where = new Int32Array(mask + 1);
  const slot = (v) => {
    let h = Math.imul(v, -1640531535) >>> 9;
    while (key[h] !== 0 && key[h] !== v) h = (h + 1) & mask;
    return h;
  };
  let offset = 0;
  for (let j = 0; j < m; j++) {
    for (let r = 0; r < k; r++, offset++) {
      const v = row[r];
      const h = slot(v);
      if (key[h] === 0) {
        key[h] = v;
        where[h] = offset;
      }
      row[r] = mul(v, back);
    }
  }
  const step = power(turn, m);
  let big = 1;
  const last = Math.floor((p - 1) / m) + 1;
  for (let i = 0; i <= last; i++) {
    const h = slot(big);
    if (key[h] !== 0) return i * m * k + where[h];
    big = mul(big, step);
  }
  return -1;
}

console.log(String(firstSecond(data[0], data[1], data[2], data.slice(3))));
