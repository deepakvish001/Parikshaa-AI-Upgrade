const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// T is tea, C is coffee, S is a samosa. Count the stretches with teas - coffees >= k.
function teaStretches(sales, k) {
  const n = sales.length;
  const shift = 2 * n + 1;
  const seen = new Int32Array(3 * n + 3);
  seen[shift] = 1;
  let low = k === 0 ? 1 : 0, total = 0, lead = 0;
  for (const order of sales) {
    if (order === "T") {
      lead++;
      low += seen[lead - k + shift];
    } else if (order === "C") {
      low -= seen[lead - k + shift];
      lead--;
    }
    total += low;
    seen[lead + shift]++;
    if (k === 0) low++;
  }
  return total;
}

console.log(String(teaStretches(data[2], Number(data[1]))));
