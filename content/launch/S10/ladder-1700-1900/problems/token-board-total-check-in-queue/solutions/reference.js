const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function buildQueue(n, s) {
  const low = (n * (n + 1)) / 2;
  if (s < low || s > n * n) return [];
  const extra = s - low;
  const order = Array.from({ length: n }, (_, i) => i + 1);
  if (extra === 0) return order;
  let size = 2;
  while ((size * (size - 1)) / 2 < extra) size++;
  const start = n - size + 1;
  const first = start + extra - ((size - 1) * (size - 2)) / 2;
  let at = start - 1;
  order[at++] = first;
  if (first !== n) order[at++] = n;
  for (let t = start; t < n; t++) if (t !== first) order[at++] = t;
  return order;
}

const order = buildQueue(data[0], data[1]);
console.log(order.length ? order.join(" ") : "-1");
