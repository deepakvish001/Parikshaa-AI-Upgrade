const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s !== "");
const n = Number(data[0]);
const q = Number(data[1]);
const sales = [];
for (let i = 0; i < n; i++) sales.push({ item: data[2 + 2 * i], qty: Number(data[3 + 2 * i]) });

function lookUp(sales, item) {
  const sold = (sale) => sale.item === item && sale.qty > 0;
  return { first: sales.find(sold) ?? null, last: sales.find(sold) ? sales.findLastIndex((sale) => sale.item === item) : -1 };
}

const out = [];
for (let j = 0; j < q; j++) {
  const { first, last } = lookUp(sales, data[2 + 2 * n + j]);
  if (first === null) out.push(last === -1 ? "never" : `no first, last ${last + 1}`);
  else out.push(`${sales.indexOf(first) + 1} ${first.qty} ${last + 1}`);
}
console.log(out.join("\n"));
