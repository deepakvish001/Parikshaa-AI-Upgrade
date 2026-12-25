const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function cleanBill(n, names, qty) {
  const total = new Map();
  for (let i = 0; i < n; i++) {
    const key = names[i].toLowerCase();
    total.set(key, (total.get(key) || 0) + qty[i]);
  }
  return [...total].filter((row) => row[1] > 0);
}

const n = Number(data[0]);
const names = [];
const qty = [];
for (let i = 0; i < n; i++) {
  names.push(data[1 + 2 * i]);
  qty.push(Number(data[2 + 2 * i]));
}
const rows = cleanBill(n, names, qty);
console.log([rows.length, ...rows.map((row) => row.join(" "))].join("\n"));
