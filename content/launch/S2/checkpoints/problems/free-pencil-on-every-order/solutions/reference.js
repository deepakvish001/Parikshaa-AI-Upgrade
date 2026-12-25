const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function paidFor(x, k) {
  return x - Math.floor(x / (k + 1));
}

function totalPaid(q, k, x) {
  let total = 0;
  for (let i = 0; i < q; i++) total += paidFor(x[i], k);
  return total;
}

const [q, k] = data;
console.log(totalPaid(q, k, data.slice(2, 2 + q)));
