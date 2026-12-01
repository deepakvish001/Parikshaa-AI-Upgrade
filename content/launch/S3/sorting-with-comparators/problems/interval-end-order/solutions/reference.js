const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
const l = new Array(n);
const r = new Array(n);
const order = new Array(n);
for (let i = 0; i < n; i++) {
  l[i] = Number(data[1 + 2 * i]);
  r[i] = Number(data[2 + 2 * i]);
  order[i] = i;
}
// Every value is below 2^53, so a Number holds it exactly. The comparator compares with < and >
// and returns -1 or 1: the earlier end first, then the later start, then the smaller number.
order.sort((a, b) => {
  if (r[a] !== r[b]) return r[a] < r[b] ? -1 : 1;
  if (l[a] !== l[b]) return l[a] > l[b] ? -1 : 1;
  return a - b;
});
process.stdout.write(order.map((i) => i + 1).join(" ") + "\n");
