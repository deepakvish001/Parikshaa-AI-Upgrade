const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// d[i], c[i], w[i] belong to lot i; rules[k] = [u, v] with u before v. Return the smallest worst fine.
function leastWorstFine(d, c, w, rules) {
  const n = d.length;
  const ordered = rules.slice().sort((a, b) => b[0] - a[0]);
  let total = 0;
  let heaviest = 0;
  for (let i = 0; i < n; i++) {
    total += d[i];
    heaviest = Math.max(heaviest, w[i]);
  }
  let low = 0;
  let high = heaviest * total;
  const due = new Float64Array(n);
  const order = new Int32Array(n);
  while (low < high) {
    const mid = Math.floor((low + high) / 2);
    for (let i = 0; i < n; i++) due[i] = c[i] + Math.floor(mid / w[i]);
    for (const [u, v] of ordered) due[u] = Math.min(due[u], due[v] - d[v]);
    for (let i = 0; i < n; i++) order[i] = i;
    order.sort((a, b) => due[a] - due[b]);
    let clock = 0;
    let fits = true;
    for (const i of order) {
      clock += d[i];
      if (clock > due[i]) {
        fits = false;
        break;
      }
    }
    if (fits) high = mid;
    else low = mid + 1;
  }
  return low;
}

const [n, m] = data;
const rules = [];
for (let k = 0; k < m; k++) rules.push([data[2 + 3 * n + 2 * k] - 1, data[3 + 3 * n + 2 * k] - 1]);
console.log(leastWorstFine(data.slice(2, 2 + n), data.slice(2 + n, 2 + 2 * n), data.slice(2 + 2 * n, 2 + 3 * n), rules));
