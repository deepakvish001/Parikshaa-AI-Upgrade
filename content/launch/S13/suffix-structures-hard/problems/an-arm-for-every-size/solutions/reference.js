const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// reach[i]: length of the longest piece of s that fits at position i of t.
// Both strings are read backwards, so a piece that starts at i ends there.
function longestPieces(s, t) {
  const cap = 2 * s.length + 2;
  const nxt = new Int32Array(cap * 26); // 0 means "no transition"
  const link = new Int32Array(cap);
  const len = new Int32Array(cap);
  link[0] = -1;
  let states = 1;
  let last = 0;
  for (let i = s.length - 1; i >= 0; i--) {
    const x = s.charCodeAt(i) - 97;
    const cur = states++;
    let p = last;
    len[cur] = len[last] + 1;
    while (p !== -1 && nxt[p * 26 + x] === 0) {
      nxt[p * 26 + x] = cur;
      p = link[p];
    }
    if (p !== -1) {
      const q = nxt[p * 26 + x];
      if (len[q] === len[p] + 1) {
        link[cur] = q;
      } else {
        const clone = states++;
        nxt.copyWithin(clone * 26, q * 26, q * 26 + 26);
        len[clone] = len[p] + 1;
        link[clone] = link[q];
        link[q] = clone;
        link[cur] = clone;
        while (p !== -1 && nxt[p * 26 + x] === q) {
          nxt[p * 26 + x] = clone;
          p = link[p];
        }
      }
    }
    last = cur;
  }
  const reach = new Int32Array(t.length);
  let state = 0;
  let have = 0;
  for (let i = t.length - 1; i >= 0; i--) {
    const x = t.charCodeAt(i) - 97;
    while (state && nxt[state * 26 + x] === 0) {
      state = link[state];
      have = len[state];
    }
    if (nxt[state * 26 + x]) {
      state = nxt[state * 26 + x];
      have++;
    }
    reach[i] = have;
  }
  return reach;
}

// Return an array: the smallest number of pieces for the sizes 1, 2, ..., t.length.
function armPlan(s, t) {
  const m = t.length;
  const reach = longestPieces(s, t);
  if (reach.includes(0)) return new Array(m).fill(-1);
  const first = new Int32Array(m + 1).fill(-1); // lists of positions by their longest piece
  const after = new Int32Array(m);
  for (let i = 0; i < m; i++) {
    after[i] = first[reach[i]];
    first[reach[i]] = i;
  }
  const up = Int32Array.from({ length: m + 1 }, (_, i) => i);
  const jumps = new Int32Array(m + 1);
  const answer = [];
  for (let size = 1; size <= m; size++) {
    for (let i = first[size - 1]; i !== -1; i = after[i]) {
      up[i] = i + size - 1;
      jumps[i] = 1;
    }
    let at = 0;
    let used = 0;
    for (;;) {
      while (up[at] !== at) {
        const p = up[at];
        jumps[at] += jumps[p];
        up[at] = up[p];
        used += jumps[at];
        at = up[at];
      }
      if (at === m) break;
      used++;
      at += size;
    }
    answer.push(used);
  }
  return answer;
}

console.log(armPlan(data[0], data[1]).join(" "));
