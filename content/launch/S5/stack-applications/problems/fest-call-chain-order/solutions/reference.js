const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// kids[v] lists the juniors of v in increasing order.
// Preorder with our own stack: pop a person, record the call, push the juniors
// in DECREASING order so the smallest is on top.
function callOrder(n, kids) {
  const order = [];
  const st = [1];
  while (st.length > 0) {
    const u = st.pop();
    order.push(u);
    for (let k = kids[u].length - 1; k >= 0; k--) st.push(kids[u][k]);
  }
  return order;
}

const n = Number(data[0]);
const kids = [];
for (let v = 0; v <= n; v++) kids.push([]);
for (let i = 2; i <= n; i++) kids[Number(data[i - 1])].push(i); // already increasing
process.stdout.write(callOrder(n, kids).join(" ") + "\n");
