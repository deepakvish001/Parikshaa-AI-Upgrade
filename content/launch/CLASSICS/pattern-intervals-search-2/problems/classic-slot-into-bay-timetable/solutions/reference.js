const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function addBooking(slots, s, e) {
  const result = [];
  let i = 0;
  const n = slots.length;
  while (i < n && slots[i][1] < s) result.push(slots[i++]);
  while (i < n && slots[i][0] <= e) {
    s = Math.min(s, slots[i][0]);
    e = Math.max(e, slots[i][1]);
    i++;
  }
  result.push([s, e]);
  while (i < n) result.push(slots[i++]);
  return result;
}

const n = data[0];
const slots = [];
for (let i = 0; i < n; i++) slots.push([data[1 + 2 * i], data[2 + 2 * i]]);
const result = addBooking(slots, data[1 + 2 * n], data[2 + 2 * n]);
console.log([result.length, ...result.map((p) => p[0] + " " + p[1])].join("\n"));
