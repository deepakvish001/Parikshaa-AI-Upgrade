const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function sentBy(t, k, gates) {
  let total = 0n;
  for (const [a, c, r, cycle] of gates) {
    const full = t / cycle;
    const part = (t - full * cycle) / a;
    total += full * c + (part < c ? part : c);
    if (total >= k) break;
  }
  return total;
}

// every gate is [a, c, r, c * a + r] as BigInt
function earliestTime(k, gates) {
  const [a, c, r] = gates[0];
  let low = 0n;
  let high = k * a + ((k - 1n) / c) * r;
  while (high - low > 1n) {
    const mid = (low + high) >> 1n;
    if (sentBy(mid, k, gates) >= k) high = mid;
    else low = mid;
  }
  return high;
}

const n = Number(data[0]);
const k = BigInt(data[1]);
const gates = [];
for (let i = 0; i < n; i++) {
  const a = BigInt(data[2 + 3 * i]);
  const c = BigInt(data[3 + 3 * i]);
  const r = BigInt(data[4 + 3 * i]);
  gates.push([a, c, r, c * a + r]);
}
console.log(String(earliestTime(k, gates)));
