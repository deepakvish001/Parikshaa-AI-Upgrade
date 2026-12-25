const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the smallest total cost of valley to ridge cables that connect all huts.
function xorCable(p, q, x, y) {
  const build = (codes, base) => {
    const huts = codes.map((c, i) => [c, base + i]).sort((s, t) => s[0] - t[0]);
    const nodes = [];
    const node = (lo, hi) => {
      const differ = huts[lo][0] ^ huts[hi - 1][0];
      const v = { bit: -1, left: 0, right: 0, code: huts[lo][0], lo, hi };
      if (differ) {
        v.bit = 31 - Math.clz32(differ);
        const from = ((huts[lo][0] >> v.bit) | 1) << v.bit;
        let s = lo, e = hi;
        while (s < e) {
          const mid = (s + e) >> 1;
          if (huts[mid][0] < from) s = mid + 1;
          else e = mid;
        }
        v.left = node(lo, s);
        v.right = node(s, hi);
      }
      nodes.push(v);
      return nodes.length - 1;
    };
    node(0, huts.length);
    return { huts, nodes };
  };
  const sides = [build(x, 0), build(y, p)];
  const n = p + q;
  const parent = [...Array(n).keys()];
  const find = (t) => {
    while (parent[t] !== t) t = parent[t] = parent[parent[t]];
    return t;
  };
  const comp = new Int32Array(n), best = new Int32Array(n), mate = new Int32Array(n);
  let total = 0, groups = n;
  while (groups > 1) {
    for (let t = 0; t < n; t++) comp[t] = find(t);
    mate.fill(-1);
    for (let side = 0; side < 2; side++) {
      const other = sides[1 - side], nodes = other.nodes;
      const mark = new Int32Array(nodes.length), first = new Int32Array(nodes.length), second = new Int32Array(nodes.length).fill(-1);
      for (let v = 0; v < nodes.length; v++) {
        const node = nodes[v];
        if (node.bit < 0) {
          first[v] = other.huts[node.lo][1];
          for (let k = node.lo; k < node.hi && second[v] < 0; k++) if (comp[other.huts[k][1]] !== comp[first[v]]) second[v] = other.huts[k][1];
          mark[v] = second[v] < 0 ? comp[first[v]] : -1;
        } else mark[v] = mark[node.left] === mark[node.right] ? mark[node.left] : -1;
      }
      const top = nodes.length - 1;
      for (const [code, hut] of sides[side].huts) {
        const g = comp[hut];
        if (mark[top] === g) continue;
        let v = top;
        while (nodes[v].bit >= 0) {
          const node = nodes[v], one = (code >> node.bit) & 1;
          const near = one ? node.right : node.left, far = one ? node.left : node.right;
          v = mark[near] === g ? far : near;
        }
        const cost = code ^ nodes[v].code;
        if (mate[g] < 0 || cost < best[g]) {
          best[g] = cost;
          mate[g] = comp[first[v]] !== g ? first[v] : second[v];
        }
      }
    }
    for (let g = 0; g < n; g++) {
      if (mate[g] < 0) continue;
      const a = find(g), b = find(mate[g]);
      if (a !== b) {
        parent[a] = b;
        total += best[g];
        groups--;
      }
    }
  }
  return total;
}

const p = data[0], q = data[1];
console.log(String(xorCable(p, q, data.slice(2, 2 + p), data.slice(2 + p, 2 + p + q))));
