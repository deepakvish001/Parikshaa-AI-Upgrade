const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0];
const key = data.slice(1, 1 + n);
const order = key.slice().sort();
const value = new Map();
let total = 0;
for (let i = n - 1; i >= 0; i--) {
  total += order[i];
  value.set(order[i], total);
}
console.log(key.map((k) => value.get(k)).join(" "));
