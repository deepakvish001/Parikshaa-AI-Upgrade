const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// fee and rate are for tractors 0..n-1. Return the array of counts.
function hoursWon(n, hours, fee, rate) {
  const order = [...Array(n).keys()].sort((a, b) => rate[b] - rate[a] || fee[a] - fee[b] || a - b);
  const stack = [];
  const start = [];
  for (const i of order) {
    if (stack.length && rate[stack[stack.length - 1]] === rate[i]) continue;
    let first = 1;
    while (stack.length) {
      const j = stack[stack.length - 1];
      first = Math.ceil((fee[i] - fee[j]) / (rate[j] - rate[i]));
      if (first > start[start.length - 1]) break;
      stack.pop();
      start.pop();
    }
    if (!stack.length) first = 1;
    if (first <= hours) {
      stack.push(i);
      start.push(first);
    }
  }
  const won = new Array(n).fill(0);
  for (let k = 0; k < stack.length; k++) {
    const end = k + 1 < stack.length ? start[k + 1] : hours + 1;
    won[stack[k]] = end - start[k];
  }
  return won;
}

const n = data[0];
const fee = [];
const rate = [];
for (let i = 0; i < n; i++) {
  fee.push(data[2 + 2 * i]);
  rate.push(data[3 + 2 * i]);
}
console.log(hoursWon(n, data[1], fee, rate).join(" "));
