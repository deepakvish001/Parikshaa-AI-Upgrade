const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// jobs holds [1, i, e] or [2, l, r, x]. Return the answers of the type 2 jobs.
function runGears(m, gears, jobs) {
  let phi = m;
  let rest = m;
  for (let p = 2; p * p <= rest; p++) {
    if (rest % p !== 0) continue;
    while (rest % p === 0) rest /= p;
    phi -= phi / p;
  }
  if (rest > 1) phi -= phi / rest;
  // products stay below (2 * phi)^2 < 2^53, so plain numbers are exact
  const cut = (v) => (v < phi ? v : (v % phi) + phi);
  let size = 1;
  while (size < gears.length) size *= 2;
  const tree = new Array(2 * size).fill(cut(1));
  gears.forEach((e, i) => (tree[size + i] = cut(e)));
  for (let i = size - 1; i > 0; i--) tree[i] = cut(tree[2 * i] * tree[2 * i + 1]);
  const out = [];
  for (const job of jobs) {
    if (job[0] === 1) {
      let i = size + job[1] - 1;
      tree[i] = cut(job[2]);
      while (i > 1) {
        i >>= 1;
        tree[i] = cut(tree[2 * i] * tree[2 * i + 1]);
      }
    } else {
      let power = cut(1);
      for (let lo = size + job[1] - 1, hi = size + job[2]; lo < hi; lo >>= 1, hi >>= 1) {
        if (lo & 1) power = cut(power * tree[lo++]);
        if (hi & 1) power = cut(power * tree[--hi]);
      }
      let value = 1 % m;
      let base = job[3];
      while (power > 0) {
        if (power % 2 === 1) value = (value * base) % m;
        base = (base * base) % m;
        power = Math.floor(power / 2);
      }
      out.push(value);
    }
  }
  return out;
}

const [m, n, q] = data;
const gears = data.slice(3, 3 + n);
const jobs = [];
let at = 3 + n;
for (let j = 0; j < q; j++) {
  const length = data[at] === 1 ? 3 : 4;
  jobs.push(data.slice(at, at + length));
  at += length;
}
const out = runGears(m, gears, jobs);
if (out.length > 0) console.log(out.join("\n"));
