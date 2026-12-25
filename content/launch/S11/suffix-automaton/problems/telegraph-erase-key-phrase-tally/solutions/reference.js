const keys = require("fs").readFileSync(0, "utf8").trim();

function countPhrases(keys) {
  const n = keys.length;
  const kids = new Int32Array((n + 1) * 26), stack = [0], typed = new Int32Array(n);
  let nodes = 1;
  for (let i = 0; i < n; i++) {
    if (keys[i] === "<") {
      if (stack.length > 1) stack.pop();
      typed[i] = -1;
      continue;
    }
    const slot = stack[stack.length - 1] * 26 + keys.charCodeAt(i) - 97;
    if (!kids[slot]) kids[slot] = nodes++;
    stack.push(kids[slot]);
    typed[i] = kids[slot];
  }
  const cap = 2 * nodes + 2;
  const nx = new Int32Array(cap * 26), link = new Int32Array(cap), len = new Int32Array(cap);
  let total = 1;
  link[0] = -1;
  function extend(last, c) {
    let p = last, cur = -1, q;
    if (nx[p * 26 + c]) {
      q = nx[p * 26 + c];
      if (len[q] === len[p] + 1) return q;
    } else {
      cur = total++;
      len[cur] = len[last] + 1;
      link[cur] = 0;
      while (p >= 0 && !nx[p * 26 + c]) { nx[p * 26 + c] = cur; p = link[p]; }
      if (p < 0) return cur;
      q = nx[p * 26 + c];
      if (len[q] === len[p] + 1) { link[cur] = q; return cur; }
    }
    const clone = total++;
    nx.copyWithin(clone * 26, q * 26, q * 26 + 26);
    link[clone] = link[q];
    len[clone] = len[p] + 1;
    while (p >= 0 && nx[p * 26 + c] === q) { nx[p * 26 + c] = clone; p = link[p]; }
    link[q] = clone;
    if (cur < 0) return clone;
    link[cur] = clone;
    return cur;
  }
  const state = new Int32Array(nodes), bfs = [0];
  for (let head = 0; head < bfs.length; head++) {
    const v = bfs[head];
    for (let c = 0; c < 26; c++) {
      const child = kids[v * 26 + c];
      if (child) {
        state[child] = extend(state[v], c);
        bfs.push(child);
      }
    }
  }
  const bucket = new Int32Array(n + 2), order = new Int32Array(total);
  for (let v = 0; v < total; v++) bucket[len[v]]++;
  for (let i = 1; i < bucket.length; i++) bucket[i] += bucket[i - 1];
  for (let v = 0; v < total; v++) order[--bucket[len[v]]] = v;
  const depth = new Int32Array(total), jump = new Int32Array(total), weight = new Int32Array(total).fill(1);
  const tin = new Int32Array(total), freeAt = new Int32Array(total), at = new Int32Array(total);
  for (let i = 1; i < total; i++) {
    const v = order[i], p = link[v], j = jump[p];
    depth[v] = depth[p] + 1;
    jump[v] = depth[p] - depth[j] === depth[j] - depth[jump[j]] ? jump[j] : p;
  }
  for (let i = total - 1; i > 0; i--) weight[link[order[i]]] += weight[order[i]];
  freeAt[0] = 1;
  for (let i = 1; i < total; i++) {
    const v = order[i], p = link[v];
    tin[v] = freeAt[p];
    freeAt[p] += weight[v];
    freeAt[v] = tin[v] + 1;
    at[tin[v]] = v;
  }
  function shared(a, b) {
    if (depth[a] < depth[b]) { const s = a; a = b; b = s; }
    while (depth[a] > depth[b]) a = depth[jump[a]] >= depth[b] ? jump[a] : link[a];
    while (a !== b) {
      if (jump[a] !== jump[b]) { a = jump[a]; b = jump[b]; }
      else { a = link[a]; b = link[b]; }
    }
    return len[a];
  }
  const fen = new Int32Array(total + 1);
  const change = (i, d) => { for (; i <= total; i += i & -i) fen[i] += d; };
  const upto = (i) => { let s = 0; for (; i > 0; i -= i & -i) s += fen[i]; return s; };
  const kth = (k) => {
    let pos = 0;
    for (let step = 1 << 18; step; step >>= 1)
      if (pos + step <= total && fen[pos + step] < k) { pos += step; k -= fen[pos]; }
    return pos + 1;
  };
  const history = [], answers = [];
  let count = 0;
  for (let i = 0; i < n; i++) {
    if (typed[i] < 0) {
      if (history.length) {
        const [t, old] = history.pop();
        change(t, -1);
        count = old;
      }
    } else {
      const x = state[typed[i]], t = tin[x], smaller = upto(t - 1);
      let best = 0;
      if (smaller > 0) best = shared(at[kth(smaller)], x);
      if (smaller < history.length) best = Math.max(best, shared(x, at[kth(smaller + 1)]));
      history.push([t, count]);
      count += len[x] - best;
      change(t, 1);
    }
    answers.push(count);
  }
  return answers;
}

console.log(countPhrases(keys).join("\n"));
