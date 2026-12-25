const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// rods[i] is [u, v, w]. Return one count per request.
function closedFrames(n, rods, asks) {
  const parent = new Int32Array(n + 1).map((_, i) => i);
  const value = new Int32Array(n + 1);
  const size = new Int32Array(n + 1).fill(1);
  const find = (x) => {
    if (parent[x] === x) return x;
    const r = find(parent[x]);
    if (parent[x] !== r) {
      value[x] ^= value[parent[x]];
      parent[x] = r;
    }
    return r;
  };
  const basis = new Int32Array(30);
  let rank = 0;
  let cycles = 0;
  for (const [u, v, w] of rods) {
    let a = find(u);
    let b = find(v);
    let mix = value[u] ^ value[v] ^ w;
    if (a !== b) {
      if (size[a] > size[b]) [a, b] = [b, a];
      parent[a] = b;
      value[a] = mix;
      size[b] += size[a];
      continue;
    }
    cycles++;
    while (mix) {
      const top = 31 - Math.clz32(mix);
      if (!basis[top]) {
        basis[top] = mix;
        rank++;
        break;
      }
      mix ^= basis[top];
    }
  }
  let ways = 1;
  for (let i = 0; i < cycles - rank; i++) ways = (ways * 2) % 1000000007;
  return asks.map((t) => {
    while (t) {
      const top = 31 - Math.clz32(t);
      if (!basis[top]) break;
      t ^= basis[top];
    }
    return t ? 0 : ways;
  });
}

const [n, m] = data;
const rods = [];
for (let i = 0; i < m; i++) rods.push(data.slice(3 + 3 * i, 6 + 3 * i));
console.log(closedFrames(n, rods, data.slice(3 + 3 * m)).join(" "));
