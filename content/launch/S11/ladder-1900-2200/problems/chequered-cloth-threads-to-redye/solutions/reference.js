const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// demands[i] = [r, c, f]. Return one number per demand, -1 for a rejected one.
function redye(n, m, demands) {
  const parent = new Int32Array(n + m), flip = new Int32Array(n + m);
  const zero = new Int32Array(n + m).fill(1), one = new Int32Array(n + m);
  for (let i = 0; i < n + m; i++) parent[i] = i;
  const out = [];
  let total = 0;
  for (const [r, c, f] of demands) {
    let u = r - 1, v = n + c - 1, a = 0, b = 0;
    while (parent[u] !== u) { a ^= flip[u]; u = parent[u]; }
    while (parent[v] !== v) { b ^= flip[v]; v = parent[v]; }
    const d = a ^ b ^ f;
    if (u === v) {
      if (d) {
        out.push(-1);
        continue;
      }
    } else {
      if (zero[u] + one[u] < zero[v] + one[v]) [u, v] = [v, u];
      total -= Math.min(zero[u], one[u]) + Math.min(zero[v], one[v]);
      parent[v] = u;
      flip[v] = d;
      zero[u] += d ? one[v] : zero[v];
      one[u] += d ? zero[v] : one[v];
      total += Math.min(zero[u], one[u]);
    }
    out.push(total);
  }
  return out;
}

const [n, m, q] = data;
const demands = [];
for (let i = 0; i < q; i++) demands.push(data.slice(3 + 3 * i, 6 + 3 * i));
console.log(redye(n, m, demands).join("\n"));
