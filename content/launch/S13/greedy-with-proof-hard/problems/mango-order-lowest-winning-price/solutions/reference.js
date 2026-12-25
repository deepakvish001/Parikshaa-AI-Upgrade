const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// due[i] and price[i] belong to order i (0-based). Return the n answers.
function lowestPrices(n, due, price) {
  const day = due.map((x) => Math.min(x, n));
  const free = Array.from({ length: n + 1 }, (_, t) => t);
  const chosen = new Array(n).fill(false);
  const order = Array.from({ length: n }, (_, i) => i).sort((a, b) => price[b] - price[a]);
  for (const i of order) {
    let x = day[i];
    while (free[x] !== x) {
      free[x] = free[free[x]];
      x = free[x];
    }
    if (x > 0) {
      chosen[i] = true;
      free[x] = x - 1;
    }
  }
  const count = new Array(n + 2).fill(0);
  const least = new Array(n + 2).fill(1e9);
  const full = new Array(n + 2).fill(n + 1);
  const dearest = new Array(n + 2).fill(0);
  for (let i = 0; i < n; i++) {
    if (!chosen[i]) continue;
    count[day[i]]++;
    least[day[i]] = Math.min(least[day[i]], price[i]);
  }
  for (let t = 1; t <= n; t++) {
    count[t] += count[t - 1];
    least[t] = Math.min(least[t], least[t - 1]);
  }
  for (let t = n; t >= 1; t--) full[t] = count[t] === t ? t : full[t + 1];
  for (let i = 0; i < n; i++) {
    if (chosen[i]) continue;
    const f = full[day[i]];
    dearest[f] = Math.max(dearest[f], price[i]);
  }
  for (let t = n; t >= 1; t--) dearest[t] = Math.max(dearest[t], dearest[t + 1]);
  const result = [];
  for (let i = 0; i < n; i++) result.push(chosen[i] ? dearest[day[i]] : least[full[day[i]]]);
  return result;
}

const n = data[0];
const due = [];
const price = [];
for (let i = 0; i < n; i++) {
  due.push(data[1 + 2 * i]);
  price.push(data[2 + 2 * i]);
}
console.log(lowestPrices(n, due, price).join(" "));
