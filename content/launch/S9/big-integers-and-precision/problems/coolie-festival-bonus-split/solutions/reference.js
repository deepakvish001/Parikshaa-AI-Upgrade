const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// money and bags[i] are BigInt. Return the rupees of each coolie (BigInt).
function shareBonus(money, bags) {
  const total = bags.reduce((s, b) => s + b, 0n);
  const pay = [];
  const rest = [];
  let left = money;
  for (const b of bags) {
    const product = money * b;
    pay.push(product / total);
    rest.push(product % total);
    left -= pay[pay.length - 1];
  }
  const order = bags.map((_, i) => i);
  order.sort((x, y) => (rest[x] === rest[y] ? x - y : rest[x] < rest[y] ? 1 : -1));
  for (let k = 0; k < Number(left); k++) pay[order[k]] += 1n;
  return pay;
}

const n = Number(data[0]);
const money = BigInt(data[1]);
const bags = data.slice(2, 2 + n).map((x) => BigInt(x));
console.log(shareBonus(money, bags).join(" "));
