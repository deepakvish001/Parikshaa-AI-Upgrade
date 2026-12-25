const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

let child, sibling;  // the caves dug from a cave, as a linked list
let sourceAt, askAt, older;  // the lines of a cave: its sources, its questions, and the next line of the same list
let gone, order, above, part;
let far, puffs, keys, count_, minutes;
let len = 0;

// Puts u at the end of the list of caves if it can still be reached from v.
function reach(u, v, d) {
  if (u == 0 || u == above[v] || gone[u] == 1) return;
  above[u] = v;
  far[u] = d;
  order[len++] = u;
}

// Adds all caves behind those from place `at` on.
function spread(at, p, w) {
  for (let i = at; i < len; i++) {
    let v = order[i];
    part[v] = 1;
    reach(p[v], v, far[v] + w[v]);
    for (let u = child[v]; u > 0; u = sibling[u]) reach(u, v, far[v] + w[u]);
  }
}

// Adds sign * (puffs from the sources in the caves at places from..len-1 to the questions there), all by way of the centre.
function settle(from, sign, ops) {
  let m = 0, asked = 0;
  for (let i = from; i < len; i++) {
    let v = order[i];
    if (askAt[v] >= 0) asked = 1;
    for (let e = sourceAt[v]; e >= 0; e = older[e]) keys[m++] = 2 * (ops[e][1] + far[v]) + ops[e][0] - 1;
  }
  if (m == 0 || asked == 0) return;
  keys.subarray(0, m).sort();
  for (let i = 0; i < m; i++) {
    let bit = keys[i] % 2;
    count_[i + 1] = count_[i] + 1 - 2 * bit;
    minutes[i + 1] = minutes[i] + (1 - 2 * bit) * ((keys[i] - bit) / 2);
  }
  for (let i = from; i < len; i++) {
    let v = order[i];
    for (let e = askAt[v]; e >= 0; e = older[e]) {
      let left = ops[e][1] - far[v];
      let lo = 0, hi = m;  // how many keys are at most 2 * left + 1
      while (lo < hi) {
        let mid = (lo + hi) >> 1;
        if (keys[mid] <= 2 * left + 1) lo = mid + 1;
        else hi = mid;
      }
      puffs[e] += sign * (count_[lo] * left - minutes[lo]);
    }
  }
}

// p[i] is the cave above cave i, w[i] the minutes a puff needs between them. ops[i] is {1, t, v}, {2, t, v} or {3, t, v}.
// Return the answers of the lines of kind 3, in order.
function puffsArrived(n, p, w, ops) {
  const q = ops.length;
  const answers = [];
  child = new Int32Array(n + 1);
  sibling = new Int32Array(n + 1);
  sourceAt = new Int32Array(n + 1).fill(-1);
  askAt = new Int32Array(n + 1).fill(-1);
  older = new Int32Array(q);
  gone = new Int32Array(n + 1);
  order = new Int32Array(n + 1);
  above = new Int32Array(n + 1);
  part = new Int32Array(n + 1);
  far = new Float64Array(n + 1);
  puffs = new Float64Array(q);
  keys = new Float64Array(q + 1);
  count_ = new Float64Array(q + 1);
  minutes = new Float64Array(q + 1);
  for (let v = 2; v <= n; v++) {
    sibling[v] = child[p[v]];
    child[p[v]] = v;
  }
  for (let e = 0; e < q; e++) {
    let v = ops[e][2];
    if (ops[e][0] == 3) {
      older[e] = askAt[v];
      askAt[v] = e;
    } else {
      older[e] = sourceAt[v];
      sourceAt[v] = e;
    }
    continue;
  }
  const starts = new Int32Array(n + 1);
  let waiting = 0;
  starts[waiting++] = 1;
  while (waiting > 0) {
    let centre = starts[--waiting];
    order[0] = centre;
    above[centre] = 0;
    len = 1;
    spread(0, p, w);
    let all = len;
    for (let i = all - 1; i >= 0; i--) {
      let v = order[i];
      if (2 * part[v] >= all) {
        centre = v;  // the deepest cave with at least half of the caves below it
        break;
      }
      part[above[v]] += part[v];
    }
    gone[centre] = 1;
    order[0] = centre;
    above[centre] = 0;
    far[centre] = 0;
    len = 1;
    for (let k = child[centre], up = p[centre]; k > 0 || up > 0;) {
      let side = up > 0 ? up : k, at = len;
      let d = up > 0 ? w[centre] : w[k];
      if (up > 0) up = 0;
      else k = sibling[k];
      reach(side, centre, d);
      if (len == at) continue;
      spread(at, p, w);
      starts[waiting++] = side;
      settle(at, -1, ops);
    }
    settle(0, 1, ops);
  }
  for (let e = 0; e < q; e++) {
    if (ops[e][0] != 3) continue;
    answers.push(puffs[e]);
  }
  return answers;
}

const n = data[0], q = data[1];
const p = [0, 0, ...data.slice(2, n + 1)];
let at = n + 1;
const w = [0, 0, ...data.slice(at, at + n - 1)];
at += n - 1;
const need = [0, 3, 3, 3];  // how many numbers a line of each kind has
const ops = [];
for (let i = 0; i < q; i++) {
  ops.push(data.slice(at, at + need[data[at]]));
  at += need[data[at]];
}
console.log(puffsArrived(n, p, w, ops).join("\n"));
