const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Return, for every position of s, the length of the shortest proof that covers it, or -1.
function proofLengths(s, t) {
  const n = s.length;
  const w = s + "{" + t; // '{' comes right after 'z': the 27th letter
  const total = w.length;
  const most = 2 * total + 2;
  const link = new Int32Array(most);
  const len = new Int32Array(most);
  const ends = new Int32Array(most);
  const go = new Int32Array(most * 27);
  const prefix = new Int32Array(total);
  link[0] = -1;
  let states = 1;
  let last = 0;
  for (let i = 0; i < total; i++) {
    const ch = w.charCodeAt(i) - 97;
    const cur = states++;
    len[cur] = len[last] + 1;
    ends[cur] = 1;
    let p = last;
    while (p >= 0 && go[p * 27 + ch] === 0) {
      go[p * 27 + ch] = cur;
      p = link[p];
    }
    if (p >= 0) {
      const q = go[p * 27 + ch];
      if (len[p] + 1 === len[q]) {
        link[cur] = q;
      } else {
        const clone = states++;
        len[clone] = len[p] + 1;
        link[clone] = link[q];
        go.copyWithin(clone * 27, q * 27, q * 27 + 27);
        while (p >= 0 && go[p * 27 + ch] === q) {
          go[p * 27 + ch] = clone;
          p = link[p];
        }
        link[q] = clone;
        link[cur] = clone;
      }
    }
    last = cur;
    prefix[i] = cur;
  }
  const count = new Int32Array(total + 2);
  const sorted = new Int32Array(states);
  for (let v = 0; v < states; v++) count[len[v] + 1]++;
  for (let l = 1; l <= total + 1; l++) count[l] += count[l - 1];
  for (let v = 0; v < states; v++) sorted[count[len[v]]++] = v;
  for (let i = states - 1; i > 0; i--) ends[link[sorted[i]]] += ends[sorted[i]];
  const head = new Int32Array(n).fill(-1);
  const after = new Int32Array(n);
  const need = new Int32Array(n);
  for (let e = 0; e < n; e++) {
    const v = prefix[e];
    if (ends[v] === 1) {
      need[e] = len[link[v]] + 1;
      const start = e - need[e] + 1;
      after[e] = head[start];
      head[start] = e;
    }
  }
  const later = new Int32Array(n + 1);
  later[n] = 3 * n;
  for (let i = n - 1; i >= 0; i--) {
    later[i] = later[i + 1];
    for (let e = head[i]; e >= 0; e = after[e]) later[i] = Math.min(later[i], e);
  }
  const heap = [];
  const push = (e) => {
    let i = heap.length;
    heap.push(e);
    while (i > 0 && need[heap[(i - 1) >> 1]] > need[e]) {
      heap[i] = heap[(i - 1) >> 1];
      i = (i - 1) >> 1;
    }
    heap[i] = e;
  };
  const pop = () => {
    const e = heap.pop();
    if (!heap.length) return;
    let i = 0;
    while (2 * i + 1 < heap.length) {
      let c = 2 * i + 1;
      if (c + 1 < heap.length && need[heap[c + 1]] < need[heap[c]]) c++;
      if (need[heap[c]] >= need[e]) break;
      heap[i] = heap[c];
      i = c;
    }
    heap[i] = e;
  };
  const answer = [];
  for (let p = 0; p < n; p++) {
    for (let e = head[p]; e >= 0; e = after[e]) push(e);
    while (heap.length && heap[0] < p) pop();
    let best = heap.length ? need[heap[0]] : 3 * n;
    best = Math.min(best, later[p + 1] - p + 1);
    answer.push(best <= n ? best : -1);
  }
  return answer;
}

console.log(proofLengths(data[0], data[1]).join(" "));
