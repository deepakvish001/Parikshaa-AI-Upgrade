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

// Return the number of patterns with a calm and a stressed occurrence.
function twoFaced(s, w, limit) {
  const n = s.length;
  const calm = new Int32Array(n);
  let total = 0;
  let start = 0;
  for (let end = 0; end < n; end++) {
    total += w[end];
    while (total > limit) total -= w[start++];
    calm[end] = end - start + 1;
  }
  const { states, len, link, ends, order } = buildSam(s);
  const low = new Int32Array(states).fill(n + 1);
  const high = new Int32Array(states).fill(-1);
  for (let end = 0; end < n; end++) low[ends[end]] = high[ends[end]] = calm[end];
  let answer = 0;
  for (let i = states - 1; i > 0; i--) {
    const v = order[i];
    const up = link[v];
    answer += Math.max(0, Math.min(len[v], high[v]) - Math.max(len[up], low[v]));
    low[up] = Math.min(low[up], low[v]);
    high[up] = Math.max(high[up], high[v]);
  }
  return answer;
}

console.log(twoFaced(data[2], data.slice(3).map(Number), Number(data[1])));
