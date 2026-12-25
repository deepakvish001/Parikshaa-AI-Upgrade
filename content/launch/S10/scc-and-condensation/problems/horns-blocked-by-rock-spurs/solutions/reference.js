const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function searchAll(n, bad, roots) {
  const nxt = new Int32Array(n + 2);
  for (let i = 0; i < n + 2; i++) nxt[i] = i;
  const ptr = new Int32Array(n + 1).fill(1);
  const order = [];
  const sizes = [];
  const find = (x) => {
    while (nxt[x] !== x) {
      nxt[x] = nxt[nxt[x]];
      x = nxt[x];
    }
    return x;
  };
  for (const s of roots) {
    if (find(s) !== s) continue;
    nxt[s] = s + 1;
    const stack = [s];
    const before = order.length;
    while (stack.length) {
      const u = stack[stack.length - 1];
      const v = find(ptr[u]);
      if (v > n) {
        order.push(stack.pop());
        continue;
      }
      ptr[u] = v + 1;
      if (!bad[u].has(v)) {
        nxt[v] = v + 1;
        stack.push(v);
      }
    }
    sizes.push(order.length - before);
  }
  return [order, sizes];
}

// blocked holds pairs [u, v]: village v cannot hear u. Return [parties, heralds, biggest].
function hornGroups(n, blocked) {
  const out = Array.from({ length: n + 1 }, () => new Set());
  const into = Array.from({ length: n + 1 }, () => new Set());
  for (const [u, v] of blocked) {
    out[u].add(v);
    into[v].add(u);
  }
  const roots = Array.from({ length: n }, (_, i) => i + 1);
  const [order] = searchAll(n, out, roots);
  const [, sizes] = searchAll(n, into, order.reverse());
  const [reached] = searchAll(n, out, [order[0]]);
  let biggest = 0;
  for (const size of sizes) biggest = Math.max(biggest, size);
  return [sizes.length, reached.length === n ? sizes[0] : 0, biggest];
}

const n = data[0];
const blocked = [];
for (let i = 0; i < data[1]; i++) blocked.push([data[2 + 2 * i], data[3 + 2 * i]]);
console.log(hornGroups(n, blocked).join(" "));
