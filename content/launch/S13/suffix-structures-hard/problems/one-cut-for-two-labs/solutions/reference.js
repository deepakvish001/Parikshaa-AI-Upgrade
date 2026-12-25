const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// State 0 is the empty pattern. The ends of state v get the places start[v] .. start[v] + weight[v] - 1
// in one common order; place[i] is the place of the prefix that ends at bead i.
function buildSam(s) {
  const n = s.length;
  const nxt = new Int32Array((2 * n + 2) * 26);
  const len = new Int32Array(2 * n + 2);
  const link = new Int32Array(2 * n + 2);
  const ends = new Int32Array(n);
  let states = 1;
  let last = 0;
  link[0] = -1;
  for (let i = 0; i < n; i++) {
    const c = s.charCodeAt(i) - 97;
    const cur = states++;
    let p = last;
    len[cur] = i + 1;
    while (p >= 0 && nxt[p * 26 + c] === 0) {
      nxt[p * 26 + c] = cur;
      p = link[p];
    }
    if (p >= 0) {
      const q = nxt[p * 26 + c];
      if (len[q] === len[p] + 1) {
        link[cur] = q;
      } else {
        const clone = states++;
        len[clone] = len[p] + 1;
        link[clone] = link[q];
        nxt.copyWithin(clone * 26, q * 26, q * 26 + 26);
        while (p >= 0 && nxt[p * 26 + c] === q) {
          nxt[p * 26 + c] = clone;
          p = link[p];
        }
        link[q] = clone;
        link[cur] = clone;
      }
    }
    ends[i] = cur;
    last = cur;
  }
  const from = new Int32Array(n + 2);
  for (let v = 0; v < states; v++) from[len[v] + 1]++;
  for (let i = 1; i <= n + 1; i++) from[i] += from[i - 1];
  const order = new Int32Array(states);
  for (let v = 0; v < states; v++) order[from[len[v]]++] = v;
  const weight = new Int32Array(states);
  const start = new Int32Array(states);
  for (const v of ends) weight[v] = 1;
  const free = weight.slice();
  for (let i = states - 1; i > 0; i--) weight[link[order[i]]] += weight[order[i]];
  for (let i = 1; i < states; i++) {
    const v = order[i];
    const up = link[v];
    start[v] = free[up];
    free[up] += weight[v];
    free[v] += start[v];
  }
  return { states, nxt, len, link, weight, start, place: ends.map((v) => start[v]) };
}

// Return the number of different fair patterns.
function fairPatterns(s) {
  const n = s.length;
  const { states: m, len, link, weight, start, place } = buildSam(s);
  const line = new Int32Array(n);
  for (let i = 0; i < n; i++) line[place[i]] = i;
  const heavy = new Int32Array(m);
  for (let v = 1; v < m; v++) {
    const up = link[v];
    if (!heavy[up] || weight[v] > weight[heavy[up]]) heavy[up] = v;
  }
  const tree = new Int32Array(n + 1);
  let top2 = 1;
  while (top2 * 2 <= n) top2 *= 2;
  const change = (from, to, by) => {
    for (let k = from; k < to; k++) for (let i = line[k] + 1; i <= n; i += i & -i) tree[i] += by;
  };
  const kth = (k) => {
    let at = 0;
    for (let step = top2; step; step >>= 1) {
      if (at + step <= n && tree[at + step] < k) {
        at += step;
        k -= tree[at];
      }
    }
    return at;
  };
  // How many pairs, without the outer one, are at least `need` apart?
  const innerPairs = (many, need) => {
    let lo = 1;
    let hi = (many + 1) >> 1;
    while (lo < hi) {
      const mid = (lo + hi + 1) >> 1;
      if (kth(many - mid + 1) - kth(mid) >= need) lo = mid;
      else hi = mid - 1;
    }
    return lo - 1;
  };
  let answer = 0;
  for (let top = 1; top < m; top++) {
    if (weight[top] === 1 || (link[top] && heavy[link[top]] === top)) continue;
    const path = [];
    for (let v = top; v; v = heavy[v]) path.push(v);
    while (path.length) {
      const v = path.pop();
      const down = heavy[v];
      const to = start[v] + weight[v];
      let from = start[v];
      if (down) {
        change(from, start[down], 1);
        from = start[down] + weight[down];
      }
      change(from, to, 1);
      const many = weight[v];
      if (many === 1) continue;
      const low = len[link[v]];
      const high = len[v];
      const outer = kth(many) - kth(1);
      const spoiled = innerPairs(many, low) - innerPairs(many, high);
      answer += Math.max(0, Math.min(high, outer) - low) - spoiled;
    }
    change(start[top], start[top] + weight[top], -1);
  }
  return answer;
}

console.log(fairPatterns(data[1]));
