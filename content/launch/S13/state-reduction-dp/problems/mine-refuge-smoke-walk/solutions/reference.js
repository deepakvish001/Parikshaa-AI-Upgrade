const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// up[i], crew[i], cost[i] belong to chamber i; index 0 is not used
function safestPlan(n, up, crew, cost) {
  let most = 1;
  for (const c of cost) most = Math.max(most, c);
  let far = 1;
  while ((far + 1) * (far + 2) ** 2 <= 4 * most) far++;
  const width = far + 2;
  const joined = new Float64Array((n + 1) * width);
  const change = new Float64Array((n + 1) * width).fill(Infinity);
  const inside = new Float64Array(width);
  let best = 0;
  for (let v = n; v >= 1; v--) {
    const at = v * width;
    inside[0] = cost[v] + joined[at + 1];
    best = inside[0];
    for (let k = 1; k <= far; k++) {
      inside[k] = crew[v] * k * k + joined[at + k + 1] + change[at + k];
      if (inside[k] < best) best = inside[k];
    }
    if (v === 1) break;
    const above = up[v] * width;
    let later = best; // what v pays when the refuge is one tunnel farther
    for (let k = far + 1; k >= 1; k--) {
      let pay = best;
      if (k <= far) pay = Math.min(pay, crew[v] * k * k + joined[at + k + 1]);
      joined[above + k] += pay;
      if (inside[k - 1] - later < change[above + k]) change[above + k] = inside[k - 1] - later;
      later = pay;
    }
  }
  return best;
}

const n = data[0];
const up = [0, 0, ...data.slice(1, n)];
const crew = [0, ...data.slice(n, 2 * n)];
const cost = [0, ...data.slice(2 * n, 3 * n)];
console.log(String(safestPlan(n, up, crew, cost)));
