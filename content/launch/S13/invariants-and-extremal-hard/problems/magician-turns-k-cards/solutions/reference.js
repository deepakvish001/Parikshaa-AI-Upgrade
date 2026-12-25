const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// which parities (bit 0: even, bit 1: odd) of d have b[i] = a[(i + d) % n] for all i
function turns(a, b) {
  const n = a.length;
  const fail = new Int32Array(n);
  let mask = 0;
  for (let i = 1, k = 0; i < n; i++) {
    while (k && b[i] !== b[k]) k = fail[k - 1];
    if (b[i] === b[k]) k++;
    fail[i] = k;
  }
  for (let i = 0, k = 0; i < 2 * n - 1; i++) {
    const v = a[i % n];
    while (k && (k === n || v !== b[k])) k = fail[k - 1];
    if (v === b[k]) k++;
    if (k === n) mask |= 1 << (i - n + 1) % 2;
  }
  return mask;
}

const equal = (a, b) => a.every((v, i) => v === b[i]);

function sameCards(a, b) {
  return equal(Int32Array.from(a).sort(), Int32Array.from(b).sort());
}

// which parities of swaps turn a into b (the cards are the same); both if two cards are equal
function parities(a, b) {
  const place = new Map(a.map((v, i) => [v, i]));
  const n = a.length;
  if (place.size < n) return 3;
  const seen = new Uint8Array(n);
  let odd = 0;
  for (let start = 0; start < n; start++) {
    let i = start, length = 0;
    while (!seen[i]) {
      seen[i] = 1;
      i = place.get(b[i]);
      length++;
    }
    if (length) odd ^= (length - 1) % 2;
  }
  return 1 << odd;
}

// Return true if row a can become row b by reversing windows of exactly k cards.
function canReach(k, a, b) {
  const n = a.length;
  if (equal(a, b)) return true;
  const back = a.slice().reverse();
  if (n === k) return equal(back, b);
  if (n === k + 1) {
    const straight = turns(a, b), mirror = turns(back, b);
    if (n % 2 === 1) return straight + mirror > 0;
    return (straight & 1) !== 0 || (mirror & 2) !== 0;
  }
  if (k % 2 === 0) {
    if (!sameCards(a, b)) return false;
    return k % 4 === 2 || (parities(a, b) & 1) !== 0;
  }
  const odds = (w) => w.filter((v, i) => i % 2 === 0), evens = (w) => w.filter((v, i) => i % 2 === 1);
  const a1 = odds(a), b1 = odds(b), a2 = evens(a), b2 = evens(b);
  if (!sameCards(a1, b1) || !sameCards(a2, b2)) return false;
  const first = parities(a1, b1);
  if (n === k + 2) {
    const m = a2.length;
    const straight = turns(a2, b2), mirror = turns(a2.slice().reverse(), b2);
    let allowed = 0;
    for (let d = 0; d < 2; d++) {
      if ((straight >> d) & 1) allowed |= 1 << (d * (m - 1)) % 2;
      if ((mirror >> d) & 1) allowed |= 1 << (((m - 1) >> 1) + d * (m - 1)) % 2;
    }
    return (first & allowed) !== 0;
  }
  if (k % 4 === 3) return true;
  const second = parities(a2, b2);
  if (k % 8 === 1) return (first & 1) !== 0 && (second & 1) !== 0;
  return (first & second) !== 0;
}

const out = [];
let at = 1;
for (let show = 0; show < data[0]; show++) {
  const n = data[at], k = data[at + 1];
  const a = data.slice(at + 2, at + 2 + n), b = data.slice(at + 2 + n, at + 2 + 2 * n);
  at += 2 + 2 * n;
  out.push(canReach(k, a, b) ? "YES" : "NO");
}
console.log(out.join("\n"));
