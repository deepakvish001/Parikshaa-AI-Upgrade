const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// labels[i] is a path like "a/b/c". Return [total, [[label, size], ...]].
function heaviestLabels(n, k, sizes, labels) {
  let total = 0;
  const group = new Map();
  for (let i = 0; i < n; i++) {
    total += sizes[i];
    const label = labels[i];
    for (let end = 1; end <= label.length; end++) {
      if (end < label.length && label[end] !== "/") continue;
      const path = label.slice(0, end);
      const g = group.get(path) || [0, 0];
      g[0] += sizes[i];
      g[1] += 1;
      group.set(path, g);
    }
  }
  const order = [...group].sort((a, b) => b[1][0] - a[1][0] || a[1][1] - b[1][1] || (a[0] < b[0] ? -1 : 1));
  return [total, order.slice(0, k).map(([tag, g]) => [tag, g[0]])];
}

const n = Number(data[0]);
const k = Number(data[1]);
const sizes = [];
const labels = [];
for (let i = 0; i < n; i++) {
  sizes.push(Number(data[2 + 2 * i]));
  labels.push(data[3 + 2 * i]);
}
const [total, top] = heaviestLabels(n, k, sizes, labels);
console.log([String(total), ...top.map((row) => row.join(" "))].join("\n"));
