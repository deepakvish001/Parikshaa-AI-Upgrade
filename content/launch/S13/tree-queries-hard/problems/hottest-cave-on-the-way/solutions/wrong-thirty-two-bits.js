const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

const NEVER = 1000000000;
let up, topOf, depth;  // of a cave: where it was dug from, the head of its chain, its depth in the chain
let first, size;  // of a head: its tree has the nodes first + 1, first + 2, ...; the caves of its chain
let winner, turns;  // of a tree node: the hottest cave, and the minute at which something below can turn
let start, speed;  // the heat of a cave at minute t is start + speed * t
let now = 0;

function heat(x) {
  return (start[x] + speed[x] * now) | 0;
}

// The match at node i between the winners of its two halves.
function play(o, i) {
  const j = o + 2 * i;
  let x = winner[j], y = winner[j + 1];
  let lead = heat(x) - heat(y);
  if (lead < 0 || (lead === 0 && speed[y] > speed[x])) {
    [x, y] = [y, x];
    lead = -lead;
  }
  let soon = Math.min(turns[j], turns[j + 1]);
  if (speed[y] > speed[x]) soon = Math.min(soon, now + Math.floor(lead / (speed[y] - speed[x])) + 1);  // the first minute at which y is hotter
  winner[o + i] = x;
  turns[o + i] = soon;
}

function repair(o, i) {
  if (turns[o + i] > now) return;
  repair(o, 2 * i);
  repair(o, 2 * i + 1);
  play(o, i);
}

// The largest heat at the depths i..j of the chain of h.
function hottest(h, i, j) {
  const o = first[h];
  let best = -Infinity;
  for (i += size[h], j += size[h] + 1; i < j; i >>= 1, j >>= 1) {
    if (i & 1) {
      repair(o, i);
      best = Math.max(best, heat(winner[o + i++]));
    }
    if (j & 1) {
      repair(o, --j);
      best = Math.max(best, heat(winner[o + j]));
    }
  }
  return best;
}

// p[i] is the cave from which cave i was dug. ops[i] is [1, v, r] or [2, u, v], at minute i + 1.
// Return the answers in order. All numbers stay below 2^53.
function hottestOnRoute(n, p, ops) {
  up = p;
  const under = new Int32Array(n + 1).fill(1), heavy = new Int32Array(n + 1);
  topOf = new Int32Array(n + 1);
  depth = new Int32Array(n + 1);
  first = new Int32Array(n + 1);
  size = new Int32Array(n + 1);
  winner = new Int32Array(2 * n + 2);
  turns = new Int32Array(2 * n + 2).fill(NEVER);
  start = new Float64Array(n + 1);
  speed = new Float64Array(n + 1);
  now = 0;
  for (let v = n; v > 1; v--) under[p[v]] += under[v];
  for (let v = 2; v <= n; v++) {
    if (heavy[p[v]] === 0 || under[v] > under[heavy[p[v]]]) heavy[p[v]] = v;
  }
  let o = 0;
  for (let h = 1; h <= n; h++) {
    if (topOf[h] !== 0) continue;
    let s = 0;
    for (let v = h; v !== 0; v = heavy[v]) {
      topOf[v] = h;
      depth[v] = s++;
    }
    for (let v = h; v !== 0; v = heavy[v]) winner[o + s + depth[v]] = v;
    for (let i = s - 1; i > 0; i--) winner[o + i] = winner[o + 2 * i];
    first[h] = o;
    size[h] = s;
    o += 2 * s;
  }
  const answers = [];
  for (const op of ops) {
    now++;
    let u = op[1], v = op[2];
    if (op[0] === 1) {
      start[u] += (speed[u] - v) * now;
      speed[u] = v;
      const h = topOf[u];
      for (let i = (size[h] + depth[u]) >> 1; i > 0; i >>= 1) play(first[h], i);
    } else {
      let best = -Infinity;
      while (topOf[u] !== topOf[v]) {
        if (topOf[u] < topOf[v]) [u, v] = [v, u];
        best = Math.max(best, hottest(topOf[u], 0, depth[u]));
        u = up[topOf[u]];
      }
      best = Math.max(best, hottest(topOf[u], Math.min(depth[u], depth[v]), Math.max(depth[u], depth[v])));
      answers.push(best);
    }
  }
  return answers;
}

const n = data[0], q = data[1];
const p = Int32Array.from([0, 0, ...data.slice(2, n + 1)]);
const ops = [];
for (let i = 0; i < q; i++) ops.push(data.slice(n + 1 + 3 * i, n + 4 + 3 * i));
console.log(hottestOnRoute(n, p, ops).join("\n"));
