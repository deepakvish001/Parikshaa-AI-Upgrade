const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Read the price as text: the digits before the dot are rupees, the two after it are paise.
// Totals stay below 2^53, so Number holds them exactly as whole paise.
function priceToPaise(price) {
  const dot = price.indexOf(".");
  let rupees = 0;
  for (let i = 0; i < dot; i++) rupees = rupees * 10 + (price.charCodeAt(i) - 48);
  const paise = (price.charCodeAt(dot + 1) - 48) * 10 + (price.charCodeAt(dot + 2) - 48);
  return rupees * 100 + paise;
}

function asRupees(total) {
  const p = total % 100;
  return String((total - p) / 100) + "." + (p < 10 ? "0" : "") + String(p);
}

const n = Number(data[0]);
let total = 0;
for (let i = 0; i < n; i++) {
  const qty = Number(data[2 + 3 * i]);
  total += qty * priceToPaise(data[3 + 3 * i]);
}
process.stdout.write(String(total) + "\n" + asRupees(total) + "\n");
