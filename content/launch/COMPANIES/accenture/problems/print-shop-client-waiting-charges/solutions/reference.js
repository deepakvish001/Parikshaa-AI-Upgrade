const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// rate[1..n]; file j belongs to client[j] and takes minutes[j]. Return [total, order].
function pressOrder(n, s, rate, client, minutes) {
  const need = new Array(n + 1).fill(s);
  for (let j = 0; j < client.length; j++) need[client[j]] += minutes[j];
  const order = [];
  for (let i = 1; i <= n; i++) order.push(i);
  order.sort((a, b) => need[a] * rate[b] - need[b] * rate[a] || a - b);
  let clock = 0;
  let total = 0;
  for (const c of order) {
    clock += need[c];
    total += rate[c] * clock;
  }
  return [total, order];
}

const [n, m, s] = data;
const rate = [0, ...data.slice(3, 3 + n)];
const client = [];
const minutes = [];
for (let j = 0; j < m; j++) {
  client.push(data[3 + n + 2 * j]);
  minutes.push(data[4 + n + 2 * j]);
}
const [total, order] = pressOrder(n, s, rate, client, minutes);
console.log(String(total));
console.log(order.join(" "));
