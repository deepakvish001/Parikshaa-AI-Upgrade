const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

let under, top, first;  // of a cave: caves in its part (with itself), the head of its chain, its number in the walk order

// Numbers the caves 1..n so that a chain and the part below a cave are both blocks.
function numberCaves(n, p) {
  under = new Int32Array(n + 1).fill(1);
  top = new Int32Array(n + 1);
  first = new Int32Array(n + 1).fill(1);
  const heavy = new Int32Array(n + 1);
  const free = new Int32Array(n + 1);
  under[0] = 0;
  for (let v = n; v > 1; v--) under[p[v]] += under[v];
  for (let v = 2; v <= n; v++) {
    if (heavy[p[v]] == 0 || under[v] > under[heavy[p[v]]]) heavy[p[v]] = v;
  }
  for (let v = 1; v <= n; v++) {
    top[v] = v;
    if (v > 1 && heavy[p[v]] == v) {
      top[v] = top[p[v]];
      first[v] = first[p[v]] + 1;
    } else if (v > 1) {
      first[v] = free[p[v]];
      free[p[v]] += under[v];
    }
    free[v] = first[v] + 1 + under[heavy[v]];
  }
}
let caveAt;
let steps, shifts;  // Fenwick trees: prefix(i) = i * (sum of steps) - (sum of shifts)

function addFrom(n, i, x) {
  let shift = x * (i - 1);
  for (; i <= n; i += i & -i) {
    steps[i] += x;
    shifts[i] += shift;
  }
}

function prefix(i) {
  let a = 0, b = 0;
  for (let k = i; k > 0; k &= k - 1) {
    a += steps[k];
    b += shifts[k];
  }
  return a * i - b;
}

// The miners in the part below v.
function part(v) {
  return prefix(first[v] + under[v] - 1) - prefix(first[v] - 1);
}

// p[i] is the cave from which cave i was dug. ops[i] is one line: {1, u, v, x}, {2, v, x} or {3}.
// Return the answers of the lines of kind 3, in order.
function lampRoom(n, p, ops) {
  const q = ops.length;
  const answers = [];
  numberCaves(n, p);
  caveAt = new Int32Array(n + 1);
  for (let v = 1; v <= n; v++) caveAt[first[v]] = v;
  steps = new Float64Array(n + 2);
  shifts = new Float64Array(n + 2);
  let total = 0;
  for (let t = 0; t < q; t++) {
    if (ops[t][0] == 1) {
      let u = ops[t][1], v = ops[t][2], x = ops[t][3];
      while (1 == 1) {
        if (top[u] < top[v] || (top[u] == top[v] && first[u] < first[v])) {
          let other = u;
          u = v;
          v = other;
        }
        let same = top[u] == top[v] ? 1 : 0;
        let i = same == 1 ? first[v] : first[top[u]];
        addFrom(n, i, x);
        addFrom(n, first[u] + 1, -x);
        total += x * (first[u] - i + 1);
        if (same == 1) break;
        u = p[top[u]];
      }
      continue;
    }
    if (ops[t][0] == 2) {
      let v = ops[t][1], x = ops[t][2];
      addFrom(n, first[v], x);
      addFrom(n, first[v] + under[v], -x);
      total += x * under[v];
      continue;
    }
    let room = 1;
    if (total > 0) {
      // the first number whose prefix holds more than half of the miners
      let at = 0;
      let a = 0, b = 0;
      for (let step = 1 << 16; step > 0; step >>= 1) {
        let to = at + step;
        if (to <= n && 2 * ((a + steps[to]) * to - b - shifts[to]) <= total) {
          at = to;
          a += steps[to];
          b += shifts[to];
        }
      }
      let v = caveAt[at + 1];
      while (2 * part(top[v]) <= total) v = p[top[v]];
      let lo = first[top[v]], hi = first[v];
      while (lo < hi) {
        let mid = (lo + hi + 1) >> 1;
        if (2 * part(caveAt[mid]) > total) lo = mid;
        else hi = mid - 1;
      }
      room = caveAt[lo];
    }
    answers.push(room);
  }
  return answers;
}

const n = data[0], q = data[1];
const p = [0, 0, ...data.slice(2, n + 1)];
let at = n + 1;
const need = [0, 4, 3, 1];  // how many numbers a line of each kind has
const ops = [];
for (let i = 0; i < q; i++) {
  ops.push(data.slice(at, at + need[data[at]]));
  at += need[data[at]];
}
console.log(lampRoom(n, p, ops).join("\n"));
