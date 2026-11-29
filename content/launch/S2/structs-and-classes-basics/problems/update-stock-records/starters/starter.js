const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Find the item with this code and add delta to its qty, in place.
// If the new qty would be below 0, ignore this update.
function applyUpdate(stock, code, delta) {
  // TODO: your code here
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
