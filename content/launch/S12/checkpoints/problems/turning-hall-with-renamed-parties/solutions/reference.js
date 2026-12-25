const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return one [d, t] after every change [l, r, v], seats counted from 1.
function hallTurns(c, seats, changes) {
  const n = seats.length;
  const diff = seats.map((x, i) => (seats[(i + 1) % n] - x + c) % c);
  const primes = [];
  let m = n;
  for (let p = 2; p * p <= m; p++)
    if (m % p === 0) {
      primes.push(p);
      while (m % p === 0) m /= p;
    }
  if (m > 1) primes.push(m);
  const found = new Set();
  for (const p of primes)
    for (let d = n; d % p === 0; ) {
      d /= p;
      found.add(d);
    }
  const lengths = [...found];
  const bad = new Int32Array(n + 1);
  const tree = new Int32Array(n + 1); // Fenwick over diff
  for (const d of lengths)
    for (let i = 0; i < n; i++) if (diff[i] !== diff[(i + d) % n]) bad[d]++;
  for (let i = 1; i <= n; i++) {
    tree[i] += diff[i - 1];
    if (i + (i & -i) <= n) tree[i + (i & -i)] += tree[i];
  }
  const out = [];
  for (const [l, r, v] of changes) {
    for (const [j, step] of [[(l - 2 + n) % n, v], [r - 1, c - v]]) {
      const old = diff[j], now = (old + step) % c;
      for (const d of lengths) {
        const a = diff[(j + d) % n], b = diff[(j - d + n) % n];
        bad[d] += (a !== now) - (a !== old) + (b !== now) - (b !== old);
      }
      diff[j] = now;
      for (let i = j + 1; i <= n; i += i & -i) tree[i] += now - old;
    }
    let best = n;
    for (const p of primes)
      for (let d = n; d % p === 0 && bad[d / p] === 0; ) {
        d /= p;
        best /= p;
      }
    let t = 0;
    for (let i = best < n ? best : 0; i > 0; i &= i - 1) t += tree[i];
    out.push([best, t % c]);
  }
  return out;
}

const [n, q, c] = data;
const seats = data.slice(3, 3 + n);
const changes = [];
for (let i = 0; i < q; i++) changes.push(data.slice(3 + n + 3 * i, 6 + n + 3 * i));
console.log(hallTurns(c, seats, changes).map((p) => p.join(" ")).join("\n"));
