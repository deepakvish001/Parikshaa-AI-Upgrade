const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);
let p = 0;
const n = Number(data[p++]);
// Dish i (i = 0 .. n - 1) is bit i of an order code.
const name = [];
const price = [];
for (let i = 0; i < n; i++) {
  name.push(data[p++]);
  price.push(Number(data[p++]));
}
const q = Number(data[p++]);
const out = [];
for (let j = 0; j < q; j++) {
  const m = Number(data[p++]);
  const picked = [];
  let total = 0;
  for (let i = 0; i < n; i++) {
    if ((m >> i) & 1) { // bit i is 1: dish i is in the order
      picked.push(name[i]);
      total += price[i];
    }
  }
  if (picked.length === 0) picked.push("none"); // the code 0 has no dish
  out.push(picked.join(" ") + " " + total);
}
process.stdout.write(out.join("\n") + "\n");
