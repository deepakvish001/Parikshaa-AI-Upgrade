const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// bookings holds [phone, card]. Return [customers, most bookings].
function countCustomers(n, bookings) {
  const SHIFT = 200000;
  const parent = new Int32Array(2 * SHIFT + 1);
  for (let i = 0; i <= 2 * SHIFT; i++) parent[i] = i;
  const find = (x) => {
    while (parent[x] !== x) {
      parent[x] = parent[parent[x]];
      x = parent[x];
    }
    return x;
  };
  for (const [p, c] of bookings) {
    const a = find(p);
    const b = find(SHIFT + c);
    if (a !== b) parent[a] = b;
  }
  const total = new Map();
  let most = 0;
  for (const [p] of bookings) {
    const root = find(p);
    const next = (total.get(root) || 0) + 1;
    total.set(root, next);
    most = Math.max(most, next);
  }
  return [total.size, most];
}

const n = data[0];
const bookings = [];
for (let i = 0; i < n; i++) bookings.push([data[1 + 2 * i], data[2 + 2 * i]]);
console.log(countCustomers(n, bookings).join(" "));
