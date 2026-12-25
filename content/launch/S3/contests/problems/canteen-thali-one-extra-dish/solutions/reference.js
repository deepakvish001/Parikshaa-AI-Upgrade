const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function extraDishPairs(n, k, slips) {
  const count = new Map();
  for (const slip of slips) count.set(slip, (count.get(slip) || 0) + 1);
  let total = 0;
  for (const slip of slips) {
    for (let i = 0; i < k; i++) {
      if (slip[i] === ".") continue;
      const smaller = slip.slice(0, i) + "." + slip.slice(i + 1);
      total += count.get(smaller) || 0;
    }
  }
  return total;
}

const n = Number(data[0]);
const k = Number(data[1]);
console.log(String(extraDishPairs(n, k, data.slice(2, 2 + n))));
