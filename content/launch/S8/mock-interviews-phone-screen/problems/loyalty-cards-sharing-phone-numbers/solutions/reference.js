const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// first[i] and second[i] are the phone ids of card i. Return [customers, most cards].
function countCustomers(n, first, second) {
  const parent = new Int32Array(200001);
  for (let x = 0; x <= 200000; x++) parent[x] = x;
  const root = (x) => {
    while (parent[x] !== x) {
      parent[x] = parent[parent[x]];
      x = parent[x];
    }
    return x;
  };
  for (let i = 0; i < n; i++) {
    const a = root(first[i]);
    const b = root(second[i]);
    if (a !== b) parent[a] = b;
  }
  const cards = new Map();
  let most = 0;
  for (let i = 0; i < n; i++) {
    const r = root(first[i]);
    cards.set(r, (cards.get(r) || 0) + 1);
    most = Math.max(most, cards.get(r));
  }
  return [cards.size, most];
}

const n = data[0];
const first = [];
const second = [];
for (let i = 0; i < n; i++) {
  first.push(data[1 + 2 * i]);
  second.push(data[2 + 2 * i]);
}
console.log(countCustomers(n, first, second).join(" "));
