const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

let top, pos;  // of a cave: the head of its heavy chain, its place; a part below is a range of places
let mark;  // 16 places in each number: does a piece start here?
let until, team;  // of the start of a piece: its last place, and whose it is (0: nobody's)
let kind, from, to, when, who;  // the news: 1 won, -1 lost, 0 a question; the places, the minute, the question
let first, last, after;  // the news of one team as a list in the order of time
let news = 0, caves = 0;
let tree;  // 4 numbers a cell: steps of the rate and of what is paid, alone and times the place

function note(c, s, i, j, t, w) {
  news++;
  kind[news] = s;
  from[news] = i;
  to[news] = j;
  when[news] = t;
  who[news] = w;
  if (first[c] == 0) {
    first[c] = news;
  } else {
    after[last[c]] = news;
  }
  last[c] = news;
}

// The start of the piece in which place i lies.
function pieceAt(i) {
  let w = i >> 4;
  let bits = mark[w] & ((2 << (i & 15)) - 1);
  while (bits == 0) {
    w--;
    bits = mark[w];
  }
  let b = 15;
  while ((bits >> b) == 0) b--;
  return 16 * w + b;
}

// Team c takes the places i..j of one chain at minute t.
function take(i, j, c, t) {
  let x = pieceAt(i);
  if (x < i) {
    until[i] = until[x];
    team[i] = team[x];
    until[x] = i - 1;
    mark[i >> 4] |= 1 << (i & 15);
  }
  x = i;
  while (x <= j) {
    let e = until[x];
    if (e > j) {
      until[j + 1] = e;
      team[j + 1] = team[x];
      mark[(j + 1) >> 4] |= 1 << ((j + 1) & 15);
      e = j;
    }
    if (team[x] > 0) note(team[x], -1, x, e, t, 0);
    if (x > i) mark[x >> 4] ^= 1 << (x & 15);
    x = e + 1;
  }
  until[i] = j;
  team[i] = c;
  note(c, 1, i, j, t, 0);
}

function put(i, s, t) {
  let at = i;
  for (; i <= caves; i += i & -i) {
    tree[4 * i] += s;
    tree[4 * i + 1] += s * at;
    tree[4 * i + 2] += s * t;
    tree[4 * i + 3] += s * t * at;
  }
}

// The cave-minutes of the places 1..k at minute t.
function upTo(k, t) {
  let rate = 0, rateAt = 0, paid = 0, paidAt = 0;
  for (let i = k; i > 0; i &= i - 1) {
    rate += tree[4 * i];
    rateAt += tree[4 * i + 1];
    paid += tree[4 * i + 2];
    paidAt += tree[4 * i + 3];
  }
  return t * ((k + 1) * rate - rateAt) - ((k + 1) * paid - paidAt);
}

// p[i] is the cave from which cave i was dug. ops[i] is {1, t, u, v, c} or {2, t, v, c}.
// Return the answers in order.
function caveMinutes(n, p, ops) {
  const q = ops.length;
  const answers = [];
  caves = n;
  const under = new Int32Array(n + 1);
  const heavy = new Int32Array(n + 1);
  const free = new Int32Array(n + 1);
  const len = new Int32Array(n + 1);
  top = new Int32Array(n + 1);
  pos = new Int32Array(n + 1);
  for (let v = n; v > 0; v--) {
    under[v]++;
    if (v > 1) under[p[v]] += under[v];
  }
  for (let v = 2; v <= n; v++) {
    if (heavy[p[v]] == 0 || under[v] > under[heavy[p[v]]]) heavy[p[v]] = v;
  }
  pos[1] = 1;
  for (let v = 1; v <= n; v++) {
    if (v > 1 && heavy[p[v]] == v) {
      top[v] = top[p[v]];
    } else {
      top[v] = v;
      if (v > 1) {
        pos[v] = free[p[v]];
        free[p[v]] += under[v];
      }
    }
    len[top[v]]++;
    if (heavy[v] != 0) {
      pos[heavy[v]] = pos[v] + 1;
      free[v] = pos[v] + 1 + under[heavy[v]];
    }
  }
  mark = new Int32Array((n >> 4) + 1);
  until = new Int32Array(n + 2);
  team = new Int32Array(n + 2);
  for (let v = 1; v <= n; v++) {
    if (top[v] != v) continue;
    until[pos[v]] = pos[v] + len[v] - 1;
    mark[pos[v] >> 4] |= 1 << (pos[v] & 15);
  }
  let most = q + 1;  // a takeover on one chain makes at most 3 pieces, and each piece is lost once
  for (let t = 0; t < q; t++) {
    if (ops[t][0] == 2) continue;
    let u = ops[t][2], v = ops[t][3];
    most += 4;
    while (top[u] != top[v]) {
      if (top[u] > top[v]) {
        u = p[top[u]];
      } else {
        v = p[top[v]];
      }
      most += 4;
    }
  }
  kind = new Int32Array(most);
  from = new Int32Array(most);
  to = new Int32Array(most);
  when = new Int32Array(most);
  who = new Int32Array(most);
  after = new Int32Array(most);
  first = new Int32Array(n + 1);
  last = new Int32Array(n + 1);
  news = 0;
  let asked = 0;
  for (let i = 0; i < q; i++) {
    let t = ops[i][1], u = ops[i][2], v = ops[i][3], c = ops[i][4];
    if (ops[i][0] == 1) {
      while (top[u] != top[v]) {
        if (top[u] < top[v]) {
          let w = u;
          u = v;
          v = w;
        }
        take(pos[top[u]], pos[u], c, t);
        u = p[top[u]];
      }
      let low = pos[u] < pos[v] ? pos[u] : pos[v];
      take(low, pos[u] + pos[v] - low, c, t);
    } else {
      note(v, 0, pos[u], pos[u] + under[u] - 1, t, asked);
      asked++;
    }
  }
  tree = new Float64Array(4 * n + 4);
  const result = new Float64Array(asked);
  for (let c = 1; c <= n; c++) {
    for (let e = first[c]; e != 0; e = after[e]) {
      if (kind[e] != 0) {
        put(from[e], kind[e], when[e]);
        put(to[e] + 1, -kind[e], when[e]);
      } else {
        result[who[e]] = upTo(to[e], when[e]) - upTo(from[e] - 1, when[e]);
      }
    }
    for (let e = first[c]; e != 0; e = after[e]) {  // clean the tree for the next team
      if (kind[e] == 0) continue;
      put(from[e], -kind[e], when[e]);
      put(to[e] + 1, kind[e], when[e]);
    }
  }
  for (let i = 0; i < asked; i++) answers.push(result[i]);
  return answers;
}

const n = data[0], q = data[1];
const p = [0, 0, ...data.slice(2, n + 1)];
let at = n + 1;
const need = [0, 5, 4];  // how many numbers a line of each kind has
const ops = [];
for (let i = 0; i < q; i++) {
  ops.push(data.slice(at, at + need[data[at]]));
  at += need[data[at]];
}
console.log(caveMinutes(n, p, ops).join("\n"));
