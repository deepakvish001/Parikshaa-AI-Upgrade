const data = require("fs").readFileSync(0, "utf8").split("\n");

function sortBy(patients, keys) {
  const order = patients.slice();
  for (let i = keys.length - 1; i >= 0; i--) {
    const [field, direction] = keys[i];
    order.sort((a, b) => (a[field] < b[field] ? -1 : a[field] > b[field] ? 1 : 0));
    if (direction === "desc") order.reverse();
  }
  return order;
}

const n = Number(data[0]);
const patients = [];
for (let i = 1; i <= n; i++) {
  const [name, ward, urgency, age] = data[i].trim().split(" ");
  patients.push({ name, ward, urgency: Number(urgency), age: Number(age) });
}
const q = Number(data[n + 1]);
const out = [];
for (let i = 0; i < q; i++) {
  const parts = data[n + 2 + i].trim().split(" ");
  const keys = [];
  for (let j = 0; j < Number(parts[0]); j++) keys.push([parts[1 + 2 * j], parts[2 + 2 * j]]);
  const result = sortBy(patients, keys);
  out.push(result.map((p) => p.name).join(" "));
}
out.push(patients.map((p) => p.name).join(" "));
console.log(out.join("\n"));
