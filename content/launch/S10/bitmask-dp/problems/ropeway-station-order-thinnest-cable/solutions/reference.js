const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// groups[k] = [s, c]; s[i] is "1" when village i is on the list. Return the value.
function thinnestCable(n, groups) {
  const size = 1 << n;
  const inside = new Int32Array(size);
  const best = new Int32Array(size);
  let people = 0;
  for (const [s, c] of groups) {
    let mask = 0;
    for (let i = 0; i < n; i++) if (s[i] === "1") mask |= 1 << i;
    inside[mask] += c;
    people += c;
  }
  for (let i = 0; i < n; i++)
    for (let mask = 0; mask < size; mask++) if ((mask >> i) & 1) inside[mask] += inside[mask ^ (1 << i)];
  for (let mask = 1; mask < size; mask++) {
    let low = people;
    for (let rest = mask; rest; rest &= rest - 1) low = Math.min(low, best[mask ^ (rest & -rest)]);
    best[mask] = Math.max(low, people - inside[mask] - inside[size - 1 - mask]);
  }
  return best[size - 1];
}

const n = Number(data[0]);
const groups = [];
for (let k = 0; k < Number(data[1]); k++) groups.push([data[2 + 2 * k], Number(data[3 + 2 * k])]);
console.log(thinnestCable(n, groups));
