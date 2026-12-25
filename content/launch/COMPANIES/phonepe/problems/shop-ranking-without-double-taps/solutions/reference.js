const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return [shop, total, customers] rows in rank order, at most k of them.
function shopRanking(k, w, time, payer, shop, amount) {
  const last = new Map();
  const total = new Map();
  const people = new Map();
  for (let i = 0; i < time.length; i++) {
    const key = payer[i] + "," + shop[i] + "," + amount[i];
    if (!last.has(key) || time[i] - last.get(key) > w) {
      last.set(key, time[i]);
      const s = shop[i];
      total.set(s, (total.get(s) || 0) + amount[i]);
      if (!people.has(s)) people.set(s, new Set());
      people.get(s).add(payer[i]);
    }
  }
  const rows = [...total.keys()].map((s) => [s, total.get(s), people.get(s).size]);
  rows.sort((a, b) => b[1] - a[1] || b[2] - a[2] || a[0] - b[0]);
  return rows.slice(0, k);
}

const [n, k, w] = data;
const time = [], payer = [], shop = [], amount = [];
for (let i = 0; i < n; i++) {
  time.push(data[3 + 4 * i]);
  payer.push(data[4 + 4 * i]);
  shop.push(data[5 + 4 * i]);
  amount.push(data[6 + 4 * i]);
}
console.log(shopRanking(k, w, time, payer, shop, amount).map((r) => r.join(" ")).join("\n"));
