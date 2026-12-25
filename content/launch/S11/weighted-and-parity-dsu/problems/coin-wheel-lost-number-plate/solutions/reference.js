const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// lines holds [kind, a, b, d]; d is 0 for a question. Return the output lines joined by "\n".
function wheelLog(n, lines) {
  const parent = new Int32Array(n + 1);
  const size = new Int32Array(n + 1).fill(1);
  const shift = new Array(n + 1).fill(0);
  for (let i = 0; i <= n; i++) parent[i] = i;
  let total = 0;
  const find = (x) => {
    total = 0;
    while (parent[x] !== x) { total += shift[x]; x = parent[x]; }
    return x;
  };
  let g = 0;
  const out = [];
  for (const [kind, a, b, d] of lines) {
    let ra = find(a);
    const pa = total;
    let rb = find(b);
    const pb = total;
    if (kind === 1) {
      let w = pa + d - pb;
      if (ra === rb) {
        let x = g, y = Math.abs(w);
        while (y) [x, y] = [y, x % y];
        g = x;
      } else {
        if (size[ra] < size[rb]) { [ra, rb] = [rb, ra]; w = -w; }
        parent[rb] = ra;
        shift[rb] = w;
        size[ra] += size[rb];
      }
      out.push(String(g));
    } else if (ra !== rb) {
      out.push("?");
    } else {
      let diff = pb - pa;
      if (g) diff = ((diff % g) + g) % g;
      out.push(String(diff + 0));
    }
  }
  return out.join("\n");
}

const n = data[0], q = data[1];
const lines = [];
let pos = 2;
for (let t = 0; t < q; t++) {
  const kind = data[pos], a = data[pos + 1], b = data[pos + 2];
  pos += 3;
  const d = kind === 1 ? data[pos++] : 0;
  lines.push([kind, a, b, d]);
}
console.log(wheelLog(n, lines));
