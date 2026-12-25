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

// run[i]: the longest stretch of t from i that, read backwards, occurs in s.
function runs(s, t) {
  const { nxt, len, link } = buildSam(s);
  const run = new Int32Array(t.length);
  let v = 0;
  let size = 0;
  for (let i = t.length - 1; i >= 0; i--) {
    const c = t.charCodeAt(i) - 97;
    while (v && !nxt[v * 26 + c]) {
      v = link[v];
      size = len[v];
    }
    if (nxt[v * 26 + c]) {
      v = nxt[v * 26 + c];
      size++;
    }
    run[i] = size;
  }
  return run;
}

// Return the number of parts of t with cost exactly k.
function exactPieces(s, t, k) {
  const m = t.length;
  const turned = runs(s, t);
  const straight = runs([...s].reverse().join(""), t);
  const far = new Int32Array(m + 1);
  far[m] = m;
  for (let i = 0; i < m; i++) far[i] = i + Math.max(turned[i], straight[i]);
  const at = new Int32Array(m + 1).map((_, i) => i);
  let step = far;
  for (let left = k - 1; left; left >>= 1) {
    if (left & 1) for (let i = 0; i <= m; i++) at[i] = step[at[i]];
    const twice = new Int32Array(m + 1);
    for (let i = 0; i <= m; i++) twice[i] = step[step[i]];
    step = twice;
  }
  let total = 0;
  for (let i = 0; i < m; i++) total += far[at[i]] - at[i];
  return total;
}

console.log(exactPieces(data[3], data[4], Number(data[2])));
