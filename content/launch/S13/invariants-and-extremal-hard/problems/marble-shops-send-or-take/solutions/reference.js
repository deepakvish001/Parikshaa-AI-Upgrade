const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// All arrays use indexes 1..n. Return the smallest cost (it can pass 2^53, so use BigInt), or -1.
function cheapestMoves(n, p, have, want, cost) {
  const extra = new Float64Array(n + 1);
  const sends = new Float64Array(n + 1);
  const order = [];
  let total = 0, seen = 0, shift = 0;
  for (let v = 1; v <= n; v++) extra[v] = have[v] - want[v];
  for (let v = n; v > 1; v--) extra[p[v]] += extra[v];
  if (extra[1] !== 0) return -1;
  for (let v = 1; v <= n; v++) {
    if (v > 1) sends[v] = sends[p[v]] + extra[v];
    order.push(v);
    total += cost[v];
  }
  order.sort((x, y) => sends[x] - sends[y]);
  for (const v of order) {
    seen += cost[v];
    if (2 * seen >= total) {
      shift = sends[v];
      break;
    }
  }
  let answer = 0n;
  for (const v of order) answer += BigInt(cost[v] * Math.abs(sends[v] - shift));
  return answer;
}

const n = data[0];
const p = [0, 0, ...data.slice(1, n)];
const take = (k) => [0, ...data.slice(n + k * n, n + (k + 1) * n)];
console.log(String(cheapestMoves(n, p, take(0), take(1), take(2))));
