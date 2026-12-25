const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

const count = new Int32Array(100001);
const divisors = new Array(100001);

function prepare(x) {
  if (divisors[x]) return;
  const list = [1];
  let rest = x;
  for (let p = 2; rest > 1; p++) {
    if (p * p > rest) p = rest;
    if (rest % p !== 0) continue;
    while (rest % p === 0) rest /= p;
    const size = list.length;
    for (let k = 0; k < size; k++) list.push(-list[k] * p);
  }
  divisors[x] = Int32Array.from(list);
}

function change(x, delta) {
  for (const d of divisors[x]) count[d > 0 ? d : -d] += delta;
}

function farthestPair(a) {
  const n = a.length;
  for (const x of a) {
    prepare(x);
    change(x, 1);
  }
  let best = 0, start = 0, low = 0;
  for (let i = 0; i < n; i++) {
    const need = i + best + 1;
    while (low < need && low < n) change(a[low++], -1);
    while (low < n) {
      let coprime = 0;
      for (const d of divisors[a[i]]) coprime += d > 0 ? count[d] : -count[-d];
      if (coprime <= 0) break;
      best++;
      start = i + 1;
      change(a[low++], -1);
    }
  }
  return [best, start];
}

const [best, start] = farthestPair(data.slice(1));
console.log(best === 0 ? "-1" : best + " " + start);
