const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// The array holds the same objects as the caller, so the change is seen outside.
// A change that would make qty negative is ignored.
function applyUpdate(stock, code, delta) {
  for (let i = 0; i < stock.length; i++) {
    if (stock[i].code === code) {
      const newQty = stock[i].qty + delta;
      if (newQty >= 0) stock[i].qty = newQty;
      return;
    }
  }
}

const n = Number(data[0]);
const stock = [];
for (let i = 0; i < n; i++) stock.push({ code: data[1 + 2 * i], qty: Number(data[2 + 2 * i]) });
const pos = 1 + 2 * n;
const m = Number(data[pos]);
for (let k = 0; k < m; k++) applyUpdate(stock, data[pos + 1 + 2 * k], Number(data[pos + 2 + 2 * k]));
const out = [];
for (const it of stock) out.push(it.code + " " + it.qty);
process.stdout.write(out.join("\n") + "\n");
