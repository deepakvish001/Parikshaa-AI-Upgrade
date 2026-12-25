const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function* donationTin(goal) {
  const gifts = [];
  let total = 0;
  while (total < goal) {
    yield total;
    const x = yield total;
    if (x > 0) {
      gifts.push(x);
      total += x;
    } else if (gifts.length > 0) {
      total -= gifts.pop();
    }
  }
  return gifts.length;
}

const [m, q] = data;
const tins = [];
for (let i = 0; i < m; i++) {
  const tin = donationTin(data[2 + i]);
  tin.next(777);
  tins.push(tin);
}
const out = [];
for (let k = 0; k < q; k++) {
  const i = data[2 + m + 2 * k] - 1;
  const x = data[3 + m + 2 * k];
  const r = tins[i].next(x);
  if (!r.done) out.push(String(r.value));
  else out.push(r.value === undefined ? "closed" : `full ${r.value}`);
}
console.log(out.join("\n"));
