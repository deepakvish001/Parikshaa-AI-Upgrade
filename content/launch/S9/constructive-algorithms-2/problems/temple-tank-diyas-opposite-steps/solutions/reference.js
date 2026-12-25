const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the lines [i, j, s] of a plan, or null if the pattern cannot be made.
function diyaMoves(n, a, b) {
  const m = a.length;
  let gap = 0;
  for (let i = 0; i < m; i++) gap += a[i] - b[i];
  if (gap % n !== 0) return null;
  const shift = gap / n;
  const order = a.map((_, i) => i).sort((x, y) => a[x] - a[y] || x - y);
  const goal = [...b].sort((x, y) => x - y);
  const walk = new Array(m).fill(0);
  for (let place = 0; place < m; place++) {
    const diya = order[place];
    const to = place + shift;
    const at = ((to % m) + m) % m;
    const turns = (to - at) / m;
    walk[diya] = goal[at] + turns * n - a[diya];
  }
  const plus = order.filter((i) => walk[i] > 0);
  const minus = order.filter((i) => walk[i] < 0);
  const plan = [];
  let x = 0;
  let y = 0;
  while (x < plus.length) {
    const i = plus[x];
    const j = minus[y];
    const s = Math.min(walk[i], -walk[j]);
    walk[i] -= s;
    walk[j] += s;
    plan.push([i + 1, j + 1, s]);
    if (walk[i] === 0) x++;
    if (walk[j] === 0) y++;
  }
  return plan;
}

const n = data[0];
const m = data[1];
const plan = diyaMoves(n, data.slice(2, 2 + m), data.slice(2 + m, 2 + 2 * m));
if (plan === null) {
  console.log(-1);
} else {
  const total = plan.reduce((sum, line) => sum + line[2], 0);
  console.log([`${total} ${plan.length}`, ...plan.map((line) => line.join(" "))].join("\n"));
}
