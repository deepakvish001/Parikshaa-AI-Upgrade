const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the first plan in dictionary order with total effort k, or "-1".
function planPile(n, k) {
  if (k < n || k > (n * (n + 1)) / 2) return "-1";
  const plan = [];
  let height = 0;
  let left = n;
  let need = k;
  while (left > 0) {
    if (height + 1 + (left - 1) <= need) {
      height++;
      need -= height;
      left--;
      plan.push("L");
    } else {
      height--;
      plan.push("U");
    }
  }
  plan.push("U".repeat(height));
  return plan.join("");
}

const out = [];
for (let i = 0; i < data[0]; i++) out.push(planPile(data[2 * i + 1], data[2 * i + 2]));
console.log(out.join("\n"));
