const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// stock[j] costumes of kind j; groups[i] = [count, mask]. Return one answer per ask.
function moreHires(m, stock, groups, asks) {
  const size = 1 << m;
  const spare = new Float64Array(size);
  const need = new Float64Array(size);
  for (let t = 1; t < size; t++) spare[t] = spare[t & (t - 1)] + stock[31 - Math.clz32(t & -t)];
  for (const [count, mask] of groups) need[mask] += count;
  for (let j = 0; j < m; j++)
    for (let t = 0; t < size; t++) if ((t >> j) & 1) need[t] += need[t ^ (1 << j)];
  let ok = true;
  for (let t = 0; t < size; t++) {
    spare[t] -= need[t];
    if (spare[t] < 0) ok = false;
  }
  if (!ok) return asks.map(() => -1);
  for (let j = 0; j < m; j++)
    for (let t = 0; t < size; t++)
      if (!((t >> j) & 1) && spare[t | (1 << j)] < spare[t]) spare[t] = spare[t | (1 << j)];
  return asks.map((a) => spare[a]);
}

const [m, n] = data;
const stock = data.slice(3, 3 + m);
const groups = [];
for (let i = 0; i < n; i++) groups.push([data[3 + m + 2 * i], data[4 + m + 2 * i]]);
console.log(moreHires(m, stock, groups, data.slice(3 + m + 2 * n)).join(" "));
