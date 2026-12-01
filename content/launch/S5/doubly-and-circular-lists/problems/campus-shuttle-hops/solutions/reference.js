const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Walk the circle once from stop 1, then answer each ride with modulo arithmetic.
function findStops(n, code, nxt, queries) {
  // order[i] is the i-th stop on the circle; pos[p] is where stop p sits in that order.
  const order = [];
  const pos = new Array(n + 1).fill(0);
  let p = 1;
  while (true) {
    pos[p] = order.length;
    order.push(p);
    p = nxt[p];
    if (p === 1) break;
  }
  const ans = [];
  for (const [a, s, t] of queries) {
    // Reduce s and t first: the product stays below 10^9, exact in a Number.
    const moves = ((s % n) * (t % n)) % n;
    const end = order[(pos[a] + moves) % n];
    ans.push(code[end]);
  }
  return ans;
}

const n = Number(data[0]);
const code = [0];
const nxt = [0];
for (let i = 0; i < n; i++) code.push(Number(data[1 + i]));
for (let i = 0; i < n; i++) nxt.push(Number(data[1 + n + i]));
const q = Number(data[1 + 2 * n]);
const queries = [];
let pos = 2 + 2 * n;
for (let i = 0; i < q; i++) {
  queries.push([Number(data[pos]), Number(data[pos + 1]), Number(data[pos + 2])]);
  pos += 3;
}
process.stdout.write(findStops(n, code, nxt, queries).join("\n") + "\n");
