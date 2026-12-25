const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// notes holds [1, a, b, r, s] or [2, a, 0, 0, 0]. Return one number per note, then the number of ways.
function coinCodes(n, p, notes) {
  const parent = new Int32Array(n + 1);
  const size = new Int32Array(n + 1).fill(1);
  const mulBy = new Array(n + 1).fill(1);
  const addBy = new Array(n + 1).fill(0);
  const pin = new Array(n + 1).fill(-1);
  for (let i = 0; i <= n; i++) parent[i] = i;
  // x * y mod m without passing 2^53
  const times = (x, y, m = p) => (((x * (y >>> 16)) % m) * 65536 + x * (y & 65535)) % m;
  const inverseOf = (x) => {
    let r = 1, e = p - 2;
    for (; e > 0; e = Math.floor(e / 2), x = times(x, x)) if (e % 2) r = times(r, x);
    return r;
  };
  let fa = 1, fb = 0;
  const find = (x) => {
    fa = 1;
    fb = 0;
    while (parent[x] !== x) {
      fb = (times(fa, addBy[x]) + fb) % p;
      fa = times(fa, mulBy[x]);
      x = parent[x];
    }
    return x;
  };
  const out = [];
  for (const [kind, u, v, r, s] of notes) {
    if (kind === 2) {
      const root = find(u);
      out.push(pin[root] < 0 ? -1 : (times(fa, pin[root]) + fb) % p);
      continue;
    }
    let ru = find(u);
    const au = fa, bu = fb;
    let rv = find(v);
    const av = fa, bv = fb;
    const c = (((times(r, bu) + s - bv) % p) + p) % p;
    if (ru === rv) {
      const k = (av - times(r, au) + p) % p;
      let ok = k !== 0 || c === 0;
      if (k !== 0) {
        const x = times(c, inverseOf(k));
        ok = pin[ru] < 0 || pin[ru] === x;
        if (ok) pin[ru] = x;
      }
      out.push(ok ? 1 : 0);
      continue;
    }
    const back = inverseOf(av);
    let m = times(times(back, r), au);
    let h = times(back, c);
    if (pin[ru] >= 0 && pin[rv] >= 0 && (times(m, pin[ru]) + h) % p !== pin[rv]) {
      out.push(0);
      continue;
    }
    if (size[ru] < size[rv]) {
      m = inverseOf(m);
      h = (p - times(h, m)) % p;
      [ru, rv] = [rv, ru];
    }
    parent[rv] = ru;
    mulBy[rv] = m;
    addBy[rv] = h;
    size[ru] += size[rv];
    if (pin[ru] < 0 && pin[rv] >= 0) pin[ru] = times((pin[rv] - h + p) % p, inverseOf(m));
    out.push(1);
  }
  let ways = 1;
  for (let i = 1; i <= n; i++)
    if (parent[i] === i && pin[i] < 0) ways = times(ways, p, 1000000007);
  out.push(ways);
  return out;
}

const n = data[0], q = data[1], p = data[2];
const notes = [];
for (let i = 0, pos = 3; i < q; i++) {
  if (data[pos] === 1) {
    notes.push(data.slice(pos, pos + 5));
    pos += 5;
  } else {
    notes.push([2, data[pos + 1], 0, 0, 0]);
    pos += 2;
  }
}
console.log(coinCodes(n, p, notes).join("\n"));
