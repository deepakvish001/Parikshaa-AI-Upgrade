const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

function fineOf(d, p) {
  // Each late day pays the rate of its own slab: days 1-7 pay 2, days 8-30 pay 5, later days pay 10.
  let raw;
  if (d <= 7) raw = 2 * d;
  else if (d <= 30) raw = 2 * 7 + 5 * (d - 7);
  else raw = 2 * 7 + 5 * 23 + 10 * (d - 30);
  // The fine is never more than the price of the book.
  return raw <= p ? raw : p;
}

function lateFines(days, price) {
  const q = days.length;
  const fines = new Array(q).fill(0);
  for (let i = 0; i < q; i++) fines[i] = fineOf(days[i], price[i]);
  return fines;
}

const q = Number(data[0]);
const days = new Array(q), price = new Array(q);
for (let i = 0; i < q; i++) {
  days[i] = Number(data[1 + 2 * i]);
  price[i] = Number(data[2 + 2 * i]);
}
process.stdout.write(lateFines(days, price).join(" ") + "\n");
