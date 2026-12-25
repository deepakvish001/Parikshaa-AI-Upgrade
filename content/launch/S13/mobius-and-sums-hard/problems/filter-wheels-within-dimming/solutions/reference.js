const P = 1000000007;

// a * b modulo P for 0 <= a, b < P, without passing 2^53
function mul(a, b) {
  return (((a * (b >>> 16)) % P) * 65536 + a * (b & 65535)) % P;
}

const INV = [0, 1];
for (let i = 2; i < 40; i++) INV.push(mul(P - Math.floor(P / i), INV[P % i]));

// The chosen factors end with `last`, taken `run` times, and have `ways` placements;
// `left` slots are empty. Add the placements of all longer lists whose new factors
// are at least `last` and have a product of at most `room`.
function extend(room, last, run, ways, left) {
  if (ways === 0 || last > room) return 0;
  const fresh = mul(ways, left), again = mul(fresh, INV[run + 1]);
  let total = again + mul(fresh, room - last);
  if (last * last <= room) total += extend(Math.floor(room / last), last, run + 1, again, left - 1);
  return (total + larger(room, last, fresh, left - 1)) % P;
}

// The next factor c is larger than `last`, it has been placed already (`ways`),
// and at least one more factor follows it.
function larger(room, last, ways, left) {
  if (ways === 0) return 0;
  let total = 0, c = last + 1, gap = 0, twins = 0;
  for (; c * c * c <= room; c++) total += extend(Math.floor(room / c), c, 1, ways, left);
  // exactly one more factor fits: c again, or anything from c + 1 to room / c
  for (; c * c <= room; c++) {
    gap += Math.floor(room / c) - c;
    twins++;
  }
  return (total + mul(mul(ways, left), (gap + mul(twins, INV[2])) % P)) % P;
}

// the number of rows of K strengths with product at most r
function rowsUpTo(K, r) {
  return (1 + mul(K, r - 1) + larger(r, 1, K, K - 1)) % P;
}

// the largest r with r^t <= n
function rootOf(n, t) {
  let r = Math.round(Math.pow(n, 1 / t));
  while (r ** t > n) r--;
  while ((r + 1) ** t <= n) r++;
  return r;
}

function gcd(a, b) {
  return b === 0 ? a : gcd(b, a % b);
}

// Return the number of different wheels, modulo P.
function countWheels(k, n) {
  let total = 0, clear = k; // clear: the turns that allow only clear glass
  for (let t = 1; 2 ** t <= n; t++) {
    if (k % t !== 0) continue;
    let phi = 0;
    for (let i = 1; i <= t; i++) if (gcd(i, t) === 1) phi++;
    total = (total + phi * rowsUpTo(k / t, rootOf(n, t))) % P;
    clear -= phi;
  }
  let inv = 1, b = k % P;
  for (let e = P - 2; e > 0; e = Math.floor(e / 2)) {
    if (e % 2 === 1) inv = mul(inv, b);
    b = mul(b, b);
  }
  return mul((total + clear) % P, inv);
}

const [k, n] = require("fs").readFileSync(0, "utf8").trim().split(/\s+/).map(Number);
console.log(String(countWheels(k, n)));
