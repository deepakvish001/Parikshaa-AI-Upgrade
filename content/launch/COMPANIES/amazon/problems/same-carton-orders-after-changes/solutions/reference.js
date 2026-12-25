const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// orders[i] is an array of [item, qty]. Return [cartons, biggest, firstOrder].
function packingSummary(orders) {
  const group = new Map();
  orders.forEach((lines, i) => {
    const total = new Map();
    for (const [item, qty] of lines) total.set(item, (total.get(item) || 0) + qty);
    const key = [...total.keys()]
      .sort((a, b) => a - b)
      .filter((item) => total.get(item) > 0)
      .map((item) => item + "x" + total.get(item))
      .join(" ");
    if (!key) return;
    if (!group.has(key)) group.set(key, [0, i + 1]);
    group.get(key)[0]++;
  });
  let biggest = 0;
  let start = 0;
  for (const [count, first] of group.values()) {
    if (count > biggest) [biggest, start] = [count, first];
  }
  return [group.size, biggest, start];
}

let pos = 1;
const orders = [];
for (let i = 0; i < data[0]; i++) {
  const s = data[pos++];
  const lines = [];
  for (let j = 0; j < s; j++, pos += 2) lines.push([data[pos], data[pos + 1]]);
  orders.push(lines);
}
console.log(packingSummary(orders).join(" "));
