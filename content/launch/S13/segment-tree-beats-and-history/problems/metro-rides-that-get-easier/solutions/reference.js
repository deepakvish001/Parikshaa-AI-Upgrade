const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

let total = 0;
let weighted;
let add;
let plain;
let heavy;

/* Adds v to add[d] and keeps all the sums. */
function put(d, v) {
  add[d] += v;
  total += v;
  weighted[0] += v * d;
  plain[d >> 9] += v;
  heavy[d >> 9] += v * d;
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

// crowd[0] is station 1. Each question is [l, r]. Return the answers in their order.
function easyRides(crowd, questions) {
  const n = crowd.length;
  const q = questions.length;
  const boards = new Int32Array(n + 1);
  const calm = new Int32Array(n + 1);
  const first = new Int32Array(n);
  const after = new Int32Array(q);
  add = new Int32Array(n + 1);
  plain = new Float64Array((n >> 9) + 1);
  heavy = new Float64Array((n >> 9) + 1);
  weighted = new Float64Array(1);
  total = 0;
  const closed = new Float64Array(n);
  const closedBlock = new Float64Array((n >> 9) + 1);
  const out = new Array(q).fill(0);
  for (let j = 0; j < q; j++) {
    let r = questions[j][1] - 1;
    after[j] = first[r];
    first[r] = j + 1;
  }
  let m = 0, c = 0;
  let closedTotal = 0;
  for (let r = 0; r < n; r++) {
    let x = crowd[r];
    while (c > 0 && crowd[calm[c - 1]] >= x) c--;
    let before = c > 0 ? calm[c - 1] : -1;
    calm[c++] = r;
    while (m > 0 && crowd[boards[m - 1]] < x) {
      m--;
      let i = boards[m];
      closed[i] = total;
      closedBlock[i >> 9] += total;
      closedTotal += total;
      put(m, -add[m]);
    }
    let d = lowerBound(boards, m, before + 1);
    if (d < m) put(d, 1);
    boards[m] = r;
    put(m, -total);  // station r starts with 0 rides
    m++;
    for (let j = first[r] - 1; j >= 0; j = after[j] - 1) {
      let l = questions[j][0] - 1;
      let answer = closedTotal, left = 0, leftHeavy = 0;
      for (let k = 0; k < l >> 9; k++) answer -= closedBlock[k];
      for (let i = (l >> 9) << 9; i < l; i++) answer -= closed[i];
      let s = lowerBound(boards, m, l);
      for (let k = 0; k < s >> 9; k++) {
        left += plain[k];
        leftHeavy += heavy[k];
      }
      for (let i = (s >> 9) << 9; i < s; i++) {
        left += add[i];
        leftHeavy += add[i] * i;
      }
      out[j] = answer + left * (m - s) + (total - left) * m - (weighted[0] - leftHeavy);
    }
  }
  return out;
}

const n = Number(data[0]), q = Number(data[1]);
const crowd = data.slice(2, 2 + n).map(Number);
let at = 2 + n;
const questions = [];
for (let i = 0; i < q; i++) {
  const size = 2;
  questions.push(data.slice(at, at + size).map(Number));
  at += size;
}
console.log(easyRides(crowd, questions).join("\n"));
