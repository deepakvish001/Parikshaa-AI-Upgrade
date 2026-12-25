const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

let houses = 0;
let w0;
let w1;
let w2;
let e0;
let e1;
let e2;

/* From house s on the daily walk grows by a + b * i. All numbers are doubled to stay whole. */
function startLine(s, a, b, t) {
  let k = s - 1, f2 = b, f1 = 2 * a + b, f0 = -k * (f1 + b * k);
  for (let i = s; i <= houses; i += i & -i) {
    w0[i] += f0;
    w1[i] += f1;
    w2[i] += f2;
    e0[i] += f0 * t;
    e1[i] += f1 * t;
    e2[i] += f2 * t;
  }
}

/* Houses u..v-1: up from counter u, then down to counter v (u = 0 or v = houses + 1: no counter there). */
function between(u, xu, v, xv, sign, t) {
  if (u === 0) {
    startLine(1, sign * (xv + v), -sign, t);
    startLine(v, -sign * (xv + v), sign, t);
  } else if (v > houses) {
    startLine(u, sign * (xu - u), sign, t);
  } else {
    let m = Math.floor((xv + v - xu + u) / 2) + 1;  /* the first house that prefers v */
    startLine(u, sign * (xu - u), sign, t);
    startLine(m, sign * (xv + v - xu + u), -2 * sign, t);
    startLine(v, -sign * (xv + v), sign, t);
  }
}

/* What the houses 1..y have walked on the days 1..t. */
function walked(y, t) {
  let a = 0, b = 0, c = 0, d = 0, e = 0, f = 0;
  for (let i = y; i > 0; i &= i - 1) {
    a += w0[i];
    b += w1[i];
    c += w2[i];
    d += e0[i];
    e += e1[i];
    f += e2[i];
  }
  return Math.floor(((a + y * (b + y * c)) * (t + 1) - (d + y * (e + y * f))) / 2);
}

/* The first place in the sorted a[0..m-1] with a value of at least x. */
function lowerBound(a, m, x) {
  let lo = 0, hi = m;
  while (lo < hi) {
    let mid = (lo + hi) >> 1;
    if (a[mid] < x) lo = mid + 1;
    else hi = mid;
  }
  return lo;
}

// Each event is [1, p, x] or [2, l, r], one a day. Return the answers.
function walkingTotal(n, events) {
  const q = events.length;
  houses = n;
  w0 = new Float64Array(n + 2);
  w1 = new Float64Array(n + 2);
  w2 = new Float64Array(n + 2);
  e0 = new Float64Array(n + 2);
  e1 = new Float64Array(n + 2);
  e2 = new Float64Array(n + 2);
  const place = new Int32Array(q + 3);
  const extra = new Int32Array(q + 3);
  place[1] = n + 1;
  let m = 2;  // the useful counters from left to right, with a wall on both sides
  const out = [];
  for (let t = 1; t <= q; t++) {
    let p = events[t - 1][1], x = events[t - 1][2];
    if (events[t - 1][0] === 2) {
      out.push(walked(x, t) - walked(p - 1, t));
      continue;
    }
    let i = lowerBound(place, m, p);
    if (place[i] <= n && extra[i] + place[i] - p <= x) continue;
    if (place[i - 1] > 0 && extra[i - 1] + p - place[i - 1] <= x) continue;
    let lo = i - 1, hi = i;
    while (place[lo] > 0 && x + p - place[lo] <= extra[lo]) lo--;
    while (place[hi] <= n && x + place[hi] - p <= extra[hi]) hi++;
    for (let j = lo; j < hi; j++) {
      if (place[j] > 0 || place[j + 1] <= n) between(place[j], extra[j], place[j + 1], extra[j + 1], -1, t);
    }
    between(place[lo], extra[lo], p, x, 1, t);
    between(p, x, place[hi], extra[hi], 1, t);
    place.copyWithin(lo + 2, hi, hi + m - hi);
    extra.copyWithin(lo + 2, hi, hi + m - hi);
    m += lo + 2 - hi;
    place[lo + 1] = p;
    extra[lo + 1] = x;
  }
  return out;
}

const n = Number(data[0]), q = Number(data[1]);
let at = 2;
const events = [];
for (let i = 0; i < q; i++) {
  const size = 3;
  events.push(data.slice(at, at + size).map(Number));
  at += size;
}
console.log(walkingTotal(n, events).join("\n"));
