const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function stillInside(n, names) {
  const inside = new Set();
  for (let i = 0; i < n; i++) {
    if (inside.has(names[i])) inside.delete(names[i]);
    else inside.add(names[i]);
  }
  return [...inside].sort();
}

const n = Number(data[0]);
const inside = stillInside(n, data.slice(1, 1 + n));
console.log(inside.length);
if (inside.length) console.log(inside.join(" "));
