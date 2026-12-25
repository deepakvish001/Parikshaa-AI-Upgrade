const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function rateCuts(n, H, fee, rate) {
  const order = [...Array(n).keys()].sort((a, b) => rate[b] - rate[a] || fee[a] - fee[b]);
  const fees = [], rates = [], starts = [];
  for (const i of order) {
    const f = fee[i], r = rate[i];
    if (rates.length && rates[rates.length - 1] === r) continue;
    let cross = 1;
    while (rates.length) {
      const gap = f - fees[fees.length - 1], fall = rates[rates.length - 1] - r;
      cross = gap > 0 ? Math.ceil(gap / fall) : 1;
      if (cross > starts[starts.length - 1]) break;
      fees.pop();
      rates.pop();
      starts.pop();
      cross = 1;
    }
    if (cross <= H) {
      fees.push(f);
      rates.push(r);
      starts.push(cross);
    }
  }
  const size = fees.length;
  const out = [];
  for (let i = 0; i < n; i++) {
    const mine = fee[i];
    const value = (k, h) => Math.floor((fees[k] + rates[k] * h - mine) / h);
    let at = 0, end = size;
    while (at < end) {
      const mid = (at + end) >> 1;
      if (fees[mid] < mine) at = mid + 1;
      else end = mid;
    }
    let best = value(at < size ? at : size - 1, at < size ? starts[at] : H);
    if (at > 0) best = Math.max(best, value(at - 1, at < size ? starts[at] - 1 : H));
    const cut = Math.max(0, rate[i] - best);
    out.push(cut <= rate[i] ? cut : -1);
  }
  return out;
}

const n = data[0], H = data[1];
const fee = [], rate = [];
for (let i = 0; i < n; i++) {
  fee.push(data[2 + 2 * i]);
  rate.push(data[3 + 2 * i]);
}
console.log(rateCuts(n, H, fee, rate).join(" "));
