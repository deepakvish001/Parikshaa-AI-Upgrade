const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// h[1..n] houses, parent[2..n]. Return [pole, difference].
function bestCut(n, h, parent) {
  const below = h.slice();
  for (let i = n; i >= 2; i--) below[parent[i]] += below[i];
  const total = below[1];
  let pole = 2;
  let diff = Math.abs(total - 2 * below[2]);
  for (let i = 2; i <= n; i++) {
    const d = Math.abs(total - 2 * below[i]);
    if (d < diff) {
      pole = i;
      diff = d;
    }
  }
  return [pole, diff];
}

const n = data[0];
const h = [0, ...data.slice(1, n + 1)];
const parent = [0, 0, ...data.slice(n + 1)];
console.log(bestCut(n, h, parent).join(" "));
