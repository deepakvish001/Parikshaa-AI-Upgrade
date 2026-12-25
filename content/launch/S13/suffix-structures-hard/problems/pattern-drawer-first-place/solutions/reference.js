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

// Return the first place of each requested card, or -1.
function findCards(s, lengths, ks) {
  const n = s.length;
  const { states: m, len, link, ends, order } = buildSam([...s].reverse().join(""));
  const first = new Int32Array(m).fill(n);
  for (let j = 0; j < n; j++) first[ends[j]] = n - 1 - j;
  for (let i = m - 1; i > 0; i--) {
    const v = order[i];
    if (first[v] < first[link[v]]) first[link[v]] = first[v];
  }
  const byLetter = Array.from({ length: 26 }, () => []);
  for (let v = 1; v < m; v++) byLetter[s.charCodeAt(first[v] + len[link[v]]) - 97].push(v);
  const head = new Int32Array(m).fill(-1); // children, the largest letter first
  const sib = new Int32Array(m).fill(-1);
  for (const group of byLetter) {
    for (const v of group) {
      sib[v] = head[link[v]];
      head[link[v]] = v;
    }
  }
  const place = new Int32Array(m);
  const pre = [];
  const stack = [0];
  while (stack.length) {
    const v = stack.pop();
    place[v] = pre.length;
    pre.push(v);
    for (let c = head[v]; c !== -1; c = sib[c]) stack.push(c);
  }
  const asked = Array.from({ length: n + 1 }, () => []);
  lengths.forEach((size, i) => asked[size].push(i));
  const tree = new Int32Array(m + 1);
  const add = (at, delta) => {
    for (; at <= m; at += at & -at) tree[at] += delta;
  };
  let top = 1;
  while (top * 2 <= m) top *= 2;
  const answer = new Array(ks.length).fill(-1);
  let cards = 0;
  let done = 0;
  for (let size = 1; size <= n; size++) {
    while (done < m && len[order[done]] === size - 1) {
      const v = order[done++];
      if (v) {
        add(place[v] + 1, -1);
        cards--;
      }
      for (let c = head[v]; c !== -1; c = sib[c]) {
        add(place[c] + 1, 1);
        cards++;
      }
    }
    for (const i of asked[size]) {
      let k = ks[i];
      let at = 0;
      if (k > cards) continue;
      for (let step = top; step; step >>= 1) {
        if (at + step <= m && tree[at + step] < k) {
          at += step;
          k -= tree[at];
        }
      }
      answer[i] = first[pre[at]] + 1;
    }
  }
  return answer;
}

const lengths = [];
const ks = [];
for (let i = 3; i < data.length; i += 2) {
  lengths.push(Number(data[i]));
  ks.push(Number(data[i + 1]));
}
console.log(findCards(data[2], lengths, ks).join("\n"));
