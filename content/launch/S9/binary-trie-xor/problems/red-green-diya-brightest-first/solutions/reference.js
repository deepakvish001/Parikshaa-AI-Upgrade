const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function pairTotal(n, red, green) {
  const child = new Int32Array(4800200);
  const cnt = new Int32Array(2400100);
  let used = 3; // node 1 is the red root, node 2 is the green root
  let total = 0;
  const add = (node, value) => {
    cnt[node]++;
    for (let b = 29; b >= 0; b--) {
      const slot = 2 * node + ((value >> b) & 1);
      if (!child[slot]) child[slot] = used++;
      node = child[slot];
      cnt[node]++;
    }
  };
  const match = (u, v, b, glow) => {
    if (!cnt[u] || !cnt[v]) return 0;
    let made = 0;
    if (b < 0) {
      made = Math.min(cnt[u], cnt[v]);
      total += made * glow;
    } else {
      const high = glow | (1 << b);
      made += match(child[2 * u], child[2 * v + 1], b - 1, high);
      made += match(child[2 * u + 1], child[2 * v], b - 1, high);
      made += match(child[2 * u], child[2 * v], b - 1, glow);
      made += match(child[2 * u + 1], child[2 * v + 1], b - 1, glow);
    }
    cnt[u] -= made;
    cnt[v] -= made;
    return made;
  };
  for (const x of red) add(1, x);
  for (const x of green) add(2, x);
  match(1, 2, 29, 0);
  return total;
}

const n = data[0];
console.log(pairTotal(n, data.slice(1, 1 + n), data.slice(1 + n)));
