const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// labels[i] is a list of the labels of record i. Return [total, [[label, size], ...]].
function heaviestLabels(n, k, ids, sizes, labels) {
  const latest = new Map();
  for (let i = 0; i < n; i++) latest.set(ids[i], i);
  let total = 0;
  const group = new Map();
  for (const i of latest.values()) {
    if (sizes[i] === 0) continue;
    total += sizes[i];
    for (const tag of labels[i]) {
      const g = group.get(tag) || [0, 0];
      g[0] += sizes[i];
      g[1] += 1;
      group.set(tag, g);
    }
  }
  const order = [...group].sort((a, b) => b[1][0] - a[1][0] || a[1][1] - b[1][1] || (a[0] < b[0] ? -1 : 1));
  return [total, order.slice(0, k).map(([tag, g]) => [tag, g[0]])];
}

const n = Number(data[0]);
const k = Number(data[1]);
const ids = [];
const sizes = [];
const labels = [];
for (let i = 0; i < n; i++) {
  ids.push(Number(data[2 + 3 * i]));
  sizes.push(Number(data[3 + 3 * i]));
  labels.push(data[4 + 3 * i] === "-" ? [] : data[4 + 3 * i].split(","));
}
const [total, top] = heaviestLabels(n, k, ids, sizes, labels);
console.log([String(total), ...top.map((row) => row.join(" "))].join("\n"));
