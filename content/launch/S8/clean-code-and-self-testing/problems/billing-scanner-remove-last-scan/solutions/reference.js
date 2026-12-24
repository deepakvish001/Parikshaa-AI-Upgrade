const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// ops[i] is "+" or "-"; prices[i] is 0 for "-". Return [amount, items, wrong removals].
function billSummary(ops, codes, prices) {
  const stacks = new Map();
  let amount = 0, items = 0, wrong = 0;
  for (let i = 0; i < ops.length; i++) {
    if (ops[i] === "+") {
      if (!stacks.has(codes[i])) stacks.set(codes[i], []);
      stacks.get(codes[i]).push(prices[i]);
      amount += prices[i];
      items++;
      continue;
    }
    const stack = stacks.get(codes[i]);
    if (!stack || stack.length === 0) {
      wrong++;
      continue;
    }
    amount -= stack.pop();
    items--;
  }
  return [amount, items, wrong];
}

const ops = [], codes = [], prices = [];
for (let k = 0, i = 1; k < Number(data[0]); k++) {
  ops.push(data[i]);
  codes.push(Number(data[i + 1]));
  if (data[i] === "+") {
    prices.push(Number(data[i + 2]));
    i += 3;
  } else {
    prices.push(0);
    i += 2;
  }
}
console.log(billSummary(ops, codes, prices).join(" "));
