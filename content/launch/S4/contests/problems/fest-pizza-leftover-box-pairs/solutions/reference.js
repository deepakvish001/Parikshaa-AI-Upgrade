const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function common(a, b) {
  while (b !== 0) [a, b] = [b, a % b];
  return a;
}

// Box i holds p[i] of q[i] slices. Return the number of pairs that make one pizza.
function wholePairs(n, p, q) {
  const seen = new Map();
  let total = 0;
  for (let i = 0; i < n; i++) {
    const g = common(p[i], q[i]);
    const a = p[i] / g;
    const b = q[i] / g;
    total += seen.get(`${b - a}/${b}`) || 0;
    const mine = `${a}/${b}`;
    seen.set(mine, (seen.get(mine) || 0) + 1);
  }
  return total;
}

const n = data[0];
const p = [];
const q = [];
for (let i = 0; i < n; i++) {
  p.push(data[1 + 2 * i]);
  q.push(data[2 + 2 * i]);
}
console.log(String(wholePairs(n, p, q)));
