const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// places is a list of [x, y]. Return the three counts.
function sortPlaces(d, places) {
  const groups = [0, 0, 0];
  const limit = BigInt(d) * BigInt(d);
  for (const [x, y] of places) {
    const walk = Math.abs(x) + Math.abs(y);
    const square = BigInt(x) * BigInt(x) + BigInt(y) * BigInt(y);
    const group = walk <= d ? 0 : square <= limit ? 1 : 2;
    groups[group]++;
  }
  return groups;
}

const [n, d] = data;
const places = [];
for (let i = 0; i < n; i++) places.push([data[2 + 2 * i], data[3 + 2 * i]]);
console.log(sortPlaces(d, places).join(" "));
