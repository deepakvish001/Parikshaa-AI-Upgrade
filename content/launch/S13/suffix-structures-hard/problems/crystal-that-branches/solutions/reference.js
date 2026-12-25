const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// The suffix automaton of all lines, built from the shortest lines to the longest.
class Lines {
  constructor(n) {
    this.states = 1;
    this.nxt = new Int32Array((2 * n + 2) * 26); // 0 means "no transition"
    this.link = new Int32Array(2 * n + 2);
    this.len = new Int32Array(2 * n + 2);
    this.link[0] = -1;
  }

  copyOf(p, q, x) {
    const { nxt, link, len } = this;
    const clone = this.states++;
    nxt.copyWithin(clone * 26, q * 26, q * 26 + 26);
    link[clone] = link[q];
    len[clone] = len[p] + 1;
    link[q] = clone;
    while (p !== -1 && nxt[p * 26 + x] === q) {
      nxt[p * 26 + x] = clone;
      p = link[p];
    }
    return clone;
  }

  // The state whose longest string is the line of state last plus the letter x.
  extend(last, x) {
    const { nxt, link, len } = this;
    let q = nxt[last * 26 + x];
    if (q) return len[q] === len[last] + 1 ? q : this.copyOf(last, q, x);
    const cur = this.states++;
    let p = last;
    len[cur] = len[last] + 1;
    while (p !== -1 && nxt[p * 26 + x] === 0) {
      nxt[p * 26 + x] = cur;
      p = link[p];
    }
    if (p !== -1) {
      q = nxt[p * 26 + x];
      link[cur] = len[q] === len[p] + 1 ? q : this.copyOf(p, q, x);
    }
    return cur;
  }
}

// A sorted set of numbers below 2^20: a bit in level l + 1 says that a word of level l is not empty.
class Places {
  constructor() {
    this.word = [32768, 1024, 32, 1].map((size) => new Int32Array(size));
  }

  add(x) {
    for (const level of this.word) {
      level[x >> 5] |= 1 << (x & 31);
      x >>= 5;
    }
  }

  drop(x) {
    for (const level of this.word) {
      level[x >> 5] &= ~(1 << (x & 31));
      x >>= 5;
      if (level[x]) return;
    }
  }

  before(x) {
    for (let l = 0; l < 4; l++, x >>= 5) {
      const bits = this.word[l][x >> 5] & ((1 << (x & 31)) - 1);
      if (!bits) continue;
      x = ((x >> 5) << 5) + 31 - Math.clz32(bits);
      while (l--) x = (x << 5) + 31 - Math.clz32(this.word[l][x]);
      return x;
    }
    return -1;
  }

  after(x) {
    const lowest = (bits) => 31 - Math.clz32(bits & -bits);
    for (let l = 0; l < 4; l++, x >>= 5) {
      const bits = this.word[l][x >> 5] & ((-1 << (x & 31)) << 1);
      if (!bits) continue;
      x = ((x >> 5) << 5) + lowest(bits);
      while (l--) x = (x << 5) + lowest(this.word[l][x]);
      return x;
    }
    return -1;
  }
}

// parent[v] for v = 2..n, type[v] for v = 1..n. Return the counts of the atoms 1..n.
function lineVarieties(n, parent, type) {
  const firstKid = new Int32Array(n + 1);
  const nextKid = new Int32Array(n + 1);
  for (let v = n; v > 1; v--) {
    nextKid[v] = firstKid[parent[v]];
    firstKid[parent[v]] = v;
  }
  const lines = new Lines(n);
  const state = new Int32Array(n + 1);
  const depth = new Int32Array(n + 1);
  const order = [1];
  for (const v of order) {
    // layer by layer
    state[v] = lines.extend(state[parent[v]], type.charCodeAt(v) - 97);
    depth[v] = depth[parent[v]] + 1;
    for (let w = firstKid[v]; w; w = nextKid[w]) order.push(w);
  }
  const { states, link, len } = lines;
  const byLength = Array.from({ length: states }, (_, i) => i).sort((a, b) => len[a] - len[b]);
  const weight = new Int32Array(states).fill(1);
  for (let i = states - 1; i > 0; i--) weight[link[byLength[i]]] += weight[byLength[i]];
  const place = new Int32Array(states); // preorder of the link tree
  const free = new Int32Array(states).fill(1);
  const low = new Int32Array(states);
  for (let i = 1; i < states; i++) {
    const x = byLength[i];
    const p = link[x];
    place[x] = free[p];
    free[p] += weight[x];
    free[x] = place[x] + 1;
    low[place[x]] = len[p];
  }
  const table = [low]; // range minimum
  for (let width = 1; 2 * width <= states; width *= 2) {
    const old = table[table.length - 1];
    const row = new Int32Array(states - 2 * width + 1);
    for (let i = 0; i < row.length; i++) row[i] = Math.min(old[i], old[i + width]);
    table.push(row);
  }
  // The longest common ending of the lines at the places a < b.
  const common = (a, b) => {
    const k = 31 - Math.clz32(b - a);
    return Math.min(table[k][a + 1], table[k][b + 1 - (1 << k)]);
  };
  const places = new Places();
  const total = new Array(n + 1).fill(0);
  const stack = [1];
  while (stack.length) {
    const v = stack.pop();
    if (v < 0) {
      places.drop(place[state[-v]]);
      continue;
    }
    const x = place[state[v]];
    const a = places.before(x);
    const b = places.after(x);
    const old = Math.max(a >= 0 ? common(a, x) : 0, b >= 0 ? common(x, b) : 0);
    total[v] = total[parent[v]] + depth[v] - old;
    places.add(x);
    stack.push(-v);
    for (let w = firstKid[v]; w; w = nextKid[w]) stack.push(w);
  }
  return total.slice(1);
}

const n = Number(data[0]);
const parent = [0, 0, ...data.slice(1, n).map(Number)];
console.log(lineVarieties(n, parent, " " + data[n]).join(" "));
