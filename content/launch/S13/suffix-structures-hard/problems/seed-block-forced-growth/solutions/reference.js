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

// seeds is a list of [l, r], counted from 1. Return [length, blocks] for each.
function growSeeds(s, seeds) {
  const { states: m, nxt, len, link, ends, order } = buildSam(s);
  const places = new Int32Array(m);
  for (const v of ends) places[v] = 1;
  for (let i = m - 1; i > 0; i--) places[link[order[i]]] += places[order[i]];
  const last = new Int32Array(m);
  const blocks = new Float64Array(m);
  for (let i = m - 1; i > 0; i--) {
    const v = order[i];
    last[v] = v;
    for (let c = 0; c < 26; c++) {
      const w = nxt[v * 26 + c];
      if (w && places[w] === places[v]) last[v] = last[w];
    }
    blocks[last[v]] += len[v] - len[link[v]];
  }
  link[0] = 0;
  const lift = [link];
  for (let k = 1; k < 17; k++) {
    const low = lift[k - 1];
    const up = new Int32Array(m);
    for (let v = 0; v < m; v++) up[v] = low[low[v]];
    lift.push(up);
  }
  return seeds.map(([l, r]) => {
    let v = ends[r - 1];
    for (let k = 16; k >= 0; k--) if (len[lift[k][v]] >= r - l + 1) v = lift[k][v];
    return [len[last[v]], blocks[last[v]]];
  });
}

const seeds = [];
for (let i = 3; i < data.length; i += 2) seeds.push([Number(data[i]), Number(data[i + 1])]);
console.log(growSeeds(data[2], seeds).map((x) => x.join(" ")).join("\n"));
