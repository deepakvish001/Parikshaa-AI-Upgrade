const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function root(parent, x) {
  while (parent[x] !== x) {
    parent[x] = parent[parent[x]];
    x = parent[x];
  }
  return x;
}

// orders[i] is [t, a, b]. Return [pieces laid, networks] after each order.
function towerOrders(n, orders) {
  const parent = Array.from({ length: n + 1 }, (_, i) => i);
  const after = Array.from({ length: n + 1 }, (_, i) => i);
  let networks = n;
  const answers = [];
  const link = (a, b) => {
    const ra = root(parent, a);
    const rb = root(parent, b);
    if (ra === rb) return;
    parent[ra] = rb;
    networks--;
  };
  for (const [t, a, b] of orders) {
    let laid = 0;
    if (t === 1) {
      for (let gap = root(after, a); gap < b; gap = root(after, gap + 1)) {
        laid++;
        link(gap, gap + 1);
        after[gap] = gap + 1;
      }
    } else {
      link(a, b);
    }
    answers.push([laid, networks]);
  }
  return answers;
}

const orders = [];
for (let i = 0; i < data[1]; i++) orders.push(data.slice(2 + 3 * i, 5 + 3 * i));
console.log(towerOrders(data[0], orders).map((row) => row.join(" ")).join("\n"));
