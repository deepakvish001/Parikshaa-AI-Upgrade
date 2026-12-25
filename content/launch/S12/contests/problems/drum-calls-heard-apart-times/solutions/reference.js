const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function countCalls(s, k) {
  const n = s.length, NODES = 1200000;
  const leftOf = new Int32Array(NODES), rightOf = new Int32Array(NODES), held = new Int32Array(NODES);
  let used = 0;
  const single = (lo, hi, x) => {
    const node = ++used;
    held[node] = 1;
    if (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (x <= mid) leftOf[node] = single(lo, mid, x);
      else rightOf[node] = single(mid + 1, hi, x);
    }
    return node;
  };
  const merge = (a, b) => {
    if (!a) return b;
    if (!b) return a;
    held[a] += held[b];
    leftOf[a] = merge(leftOf[a], leftOf[b]);
    rightOf[a] = merge(rightOf[a], rightOf[b]);
    return a;
  };
  const atLeast = (node, lo, hi, x) => {
    if (!node || hi < x) return 0;
    if (lo === hi) return lo;
    const mid = (lo + hi) >> 1;
    return atLeast(leftOf[node], lo, mid, x) || atLeast(rightOf[node], mid + 1, hi, x);
  };
  const fits = (tree, length) => {
    let at = atLeast(tree, 1, n, 1);
    for (let have = 1; have < k; have++) {
      at = atLeast(tree, 1, n, at + length);
      if (!at) return false;
    }
    return true;
  };
  const go = [new Map()], link = [-1], len = [0], tree = [0];
  let last = 0;
  for (let i = 0; i < n; i++) {
    const ch = s[i], cur = len.length;
    go.push(new Map());
    link.push(0);
    len.push(len[last] + 1);
    tree.push(single(1, n, i + 1));
    let p = last;
    while (p >= 0 && !go[p].has(ch)) {
      go[p].set(ch, cur);
      p = link[p];
    }
    if (p >= 0) {
      const q = go[p].get(ch);
      if (len[q] === len[p] + 1) link[cur] = q;
      else {
        const clone = len.length;
        go.push(new Map(go[q]));
        link.push(link[q]);
        len.push(len[p] + 1);
        tree.push(0);
        while (p >= 0 && go[p].get(ch) === q) {
          go[p].set(ch, clone);
          p = link[p];
        }
        link[q] = link[cur] = clone;
      }
    }
    last = cur;
  }
  const buckets = Array.from({ length: n + 1 }, () => []);
  for (let v = 1; v < len.length; v++) buckets[len[v]].push(v);
  let total = 0;
  for (let length = n; length > 0; length--) {
    for (const v of buckets[length]) {
      const shortest = len[link[v]] + 1, longest = Math.min(len[v], Math.floor(n / k));
      if (held[tree[v]] >= k && shortest <= longest && fits(tree[v], shortest)) {
        let low = shortest, high = longest;
        while (low < high) {
          const mid = (low + high + 1) >> 1;
          if (fits(tree[v], mid)) low = mid;
          else high = mid - 1;
        }
        total += low - shortest + 1;
      }
      const up = link[v];
      if (up > 0) tree[up] = merge(tree[up], tree[v]);
    }
  }
  return total;
}

console.log(countCalls(data[1], Number(data[0])));
