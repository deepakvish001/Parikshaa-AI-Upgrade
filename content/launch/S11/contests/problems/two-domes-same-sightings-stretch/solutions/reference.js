const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return [count, longest].
function agreeingStretches(a, b) {
  const P = 2 ** 50;
  const weight = new Float64Array(100001);
  for (let i = 0; i < weight.length; i++) weight[i] = Math.floor(Math.random() * P);
  const seen = new Map([[0, 1]]);
  const first = new Map([[0, 0]]);
  let total = 0, count = 0, longest = 0;
  for (let i = 0; i < a.length; i++) {
    total += weight[a[i]] - weight[b[i]];
    if (total < 0) total += P;
    if (total >= P) total -= P;
    const old = seen.get(total) || 0;
    count += old;
    seen.set(total, old + 1);
    if (old === 0) first.set(total, i + 1);
    longest = Math.max(longest, i + 1 - first.get(total));
  }
  return [count, longest];
}

const n = data[0];
console.log(agreeingStretches(data.slice(1, n + 1), data.slice(n + 1, 2 * n + 1)).join(" "));
