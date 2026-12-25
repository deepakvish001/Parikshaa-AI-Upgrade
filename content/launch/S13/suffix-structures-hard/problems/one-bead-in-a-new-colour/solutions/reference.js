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

// Return [bead, variety], the bead counted from 1.
function bestBead(s) {
  const n = s.length;
  const { states: m, len, link, ends, order } = buildSam(s);
  const first = new Int32Array(m).fill(n);
  const last = new Int32Array(m).fill(-1);
  for (let i = 0; i < n; i++) first[ends[i]] = last[ends[i]] = i;
  const opens = new Float64Array(n + 2);
  const closes = new Float64Array(n + 2);
  let distinct = 0;
  for (let i = m - 1; i > 0; i--) {
    const v = order[i];
    const up = link[v];
    const a = first[v];
    const b = last[v];
    distinct += len[v] - len[up];
    const small = Math.max(len[up], b - a);
    if (small < len[v]) {
      // lengths small + 1 .. len[v] are lost for the beads b - l + 1 .. a
      opens[b - len[v] + 1]++;
      opens[b - small + 1]--;
      closes[a + 1] += len[v] - small;
    }
    first[up] = Math.min(first[up], a);
    last[up] = Math.max(last[up], b);
  }
  let bead = 0;
  let variety = 0;
  let opened = 0;
  let lost = 0;
  for (let i = 0; i < n; i++) {
    opened += opens[i];
    lost += opened - closes[i];
    const total = distinct - lost + (i + 1) * (n - i);
    if (total > variety) {
      bead = i + 1;
      variety = total;
    }
  }
  return [bead, variety];
}

console.log(bestBead(data[1]).join(" "));
