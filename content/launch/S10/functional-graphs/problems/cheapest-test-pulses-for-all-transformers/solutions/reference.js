const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// to[i] and cost[i] for i = 1..n. Return [pulses, total cost].
function cheapestPulses(n, to, cost) {
  const fed = new Uint8Array(n + 1);
  const seen = new Uint8Array(n + 1);
  for (let i = 1; i <= n; i++) fed[to[i]] = 1;
  let pulses = 0;
  let total = 0;
  for (let start = 1; start <= n; start++) {
    if (fed[start]) continue;
    pulses++;
    total += cost[start];
    for (let x = start; !seen[x]; x = to[x]) seen[x] = 1;
  }
  for (let start = 1; start <= n; start++) {
    if (seen[start]) continue;
    let cheapest = cost[start];
    for (let x = start; !seen[x]; x = to[x]) {
      seen[x] = 1;
      cheapest = Math.min(cheapest, cost[x]);
    }
    pulses++;
    total += cheapest;
  }
  return [pulses, total];
}

const n = data[0];
const to = [0, ...data.slice(1, n + 1)];
const cost = [0, ...data.slice(n + 1)];
console.log(cheapestPulses(n, to, cost).join(" "));
