const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// people and par are indexed 1..n (par from 2). Return the total modulo 1000000007.
function totalRadioCalls(n, people, par) {
  const M = 1000000007;
  const mul = (a, b) => (((a * (b >>> 16)) % M) * 65536 + a * (b & 65535)) % M;
  const ways = new Array(n + 1).fill(1), done = new Array(n + 1).fill(0);
  const one = people.map((p) => p % M);
  const two = one.map((p) => mul(p, p));
  const three = one.map((p, i) => mul(two[i], p));
  for (let v = n; v >= 2; v--) {
    const u = par[v];
    const a = ways[u], b = ways[v];
    const x1 = one[u], x2 = two[u], x3 = three[u];
    const y1 = one[v], y2 = two[v], y3 = three[v];
    done[u] = (2 * (mul(done[u], b) + mul(done[v], a)) + mul(a, y3)) % M;
    one[u] = (2 * mul(x1, b) + mul(a, y1)) % M;
    two[u] = (2 * mul(x2, b) + 2 * mul(x1, y1) + mul(a, y2)) % M;
    three[u] = (2 * mul(x3, b) + 3 * mul(x2, y1) + 3 * mul(x1, y2) + mul(a, y3)) % M;
    ways[u] = (2 * mul(a, b)) % M;
  }
  return (done[1] + three[1]) % M;
}

const n = data[0];
const people = [0, ...data.slice(1, n + 1)];
const par = [0, 0, ...data.slice(n + 1, 2 * n)];
console.log(totalRadioCalls(n, people, par));
