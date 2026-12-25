const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the fewest sweeps of length at most L that give plate i exactly a[i] bolts.
function fewestSweeps(a, L) {
  const from = [];
  const many = [];
  let head = 0;
  let active = 0;
  let total = 0;
  for (let i = 0; i < a.length; i++) {
    while (head < from.length && from[head] <= i - L) active -= many[head++];
    while (active > a[i]) {
      const cut = Math.min(active - a[i], many[head]);
      many[head] -= cut;
      active -= cut;
      if (many[head] === 0) head++;
    }
    if (a[i] > active) {
      from.push(i);
      many.push(a[i] - active);
      total += a[i] - active;
      active = a[i];
    }
  }
  return total;
}

console.log(String(fewestSweeps(data.slice(2), data[1])));
