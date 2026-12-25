const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const out = [];
process.once("beforeExit", () => process.stdout.write(out.join("\n") + "\n"));

async function fetchBill(items, askPrice) {
  const totals = [];
  await Promise.all(items.map(async (item) => {
    const price = await askPrice(item.name);
    totals.push(price * item.qty);
  }));
  return totals;
}

const n = Number(data[0]);
const items = [];
const counter = new Map();
for (let i = 0; i < n; i++) {
  const [name, qty, price, delay] = data.slice(1 + 4 * i, 5 + 4 * i);
  items.push({ name, qty: Number(qty) });
  counter.set(name, { price: Number(price), delay: Number(delay) });
}

const waiting = [];
let asked = 0;
function askPrice(name) {
  out.push("ask " + name);
  return new Promise((resolve) => waiting.push({ name, order: asked++, resolve }));
}
// The counters answer one at a time, only when your code has nothing left to run.
function answer() {
  if (waiting.length === 0) return;
  let best = 0;
  for (let i = 1; i < waiting.length; i++) {
    const a = counter.get(waiting[i].name).delay, b = counter.get(waiting[best].name).delay;
    if (a < b || (a === b && waiting[i].order < waiting[best].order)) best = i;
  }
  const [call] = waiting.splice(best, 1);
  out.push("got " + call.name);
  call.resolve(counter.get(call.name).price);
  setImmediate(answer);
}

fetchBill(items, askPrice).then((totals) => {
  out.push(["bill:", ...totals].join(" "));
  out.push("total: " + totals.reduce((a, b) => a + b, 0));
});
setImmediate(answer);
