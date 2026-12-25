const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// State 0 is the empty pattern. ends[i]: state of the prefix ending at i. order: states by length.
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
  const start = new Int32Array(n + 2);
  for (let v = 0; v < states; v++) start[len[v] + 1]++;
  for (let i = 1; i <= n + 1; i++) start[i] += start[i - 1];
  const order = new Int32Array(states);
  for (let v = 0; v < states; v++) order[start[len[v]]++] = v;
  return { states, nxt, len, link, ends, order };
}

// Return the number of different tidy patterns.
function oneStain(s) {
  const n = s.length;
  const { states: m, len, link, ends, order } = buildSam(s);
  const weight = new Int32Array(m);
  for (const v of ends) weight[v] = 1;
  const free = weight.slice();
  for (let i = m - 1; i > 0; i--) weight[link[order[i]]] += weight[order[i]];
  const start = new Int32Array(m);
  const heavy = new Int32Array(m);
  for (let i = 1; i < m; i++) {
    const v = order[i];
    const up = link[v];
    start[v] = free[up];
    free[up] += weight[v];
    free[v] += start[v];
    if (!heavy[up] || weight[v] > weight[heavy[up]]) heavy[up] = v;
  }
  const line = new Int32Array(n);
  for (let i = 0; i < n; i++) line[start[ends[i]]] = i;
  let width = 1;
  while (width < n) width *= 2;
  const tree = new Int32Array(2 * width); // tree[width + p]: the gap from end p to the next end
  const setGap = (p, gap) => {
    let i = p + width;
    tree[i] = gap;
    for (i >>= 1; i; i >>= 1) {
      const best = Math.max(tree[2 * i], tree[2 * i + 1]);
      if (tree[i] === best) break;
      tree[i] = best;
    }
  };
  const before = new Int32Array(n);
  const after = new Int32Array(n);
  let answer = 0;
  for (let i = 1; i < m; i++) {
    const top = order[i];
    if (link[top] && heavy[link[top]] === top) continue;
    const places = line.slice(start[top], start[top] + weight[top]).sort();
    const many = places.length;
    for (let k = 0; k < many; k++) {
      before[places[k]] = k ? places[k - 1] : -1;
      after[places[k]] = k + 1 < many ? places[k + 1] : -1;
      if (k + 1 < many) setGap(places[k], places[k + 1] - places[k]);
    }
    let v = top;
    while (v) {
      const shortest = Math.max(len[link[v]] + 1, tree[1]);
      answer += Math.max(0, len[v] - shortest + 1);
      const down = heavy[v];
      const stop = start[v] + weight[v];
      for (let k = start[v]; k < stop; k++) {
        if (down && k === start[down]) k += weight[down];
        if (k >= stop) break;
        const p = line[k];
        const l = before[p];
        const r = after[p];
        if (l >= 0) {
          after[l] = r;
          setGap(l, r >= 0 ? r - l : 0);
        }
        if (r >= 0) {
          before[r] = l;
          setGap(p, 0);
        }
      }
      v = down;
    }
  }
  return answer;
}

console.log(oneStain(data[1]));
