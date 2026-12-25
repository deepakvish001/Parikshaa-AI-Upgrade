const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// parent[i] for i = 2..n, people[i] for i = 1..n. Return [bridge, gap].
function evenBridge(n, parent, people) {
  const total = people.slice();
  for (let v = n; v >= 2; v--) total[parent[v]] += total[v];
  let best = 0;
  let gap = Infinity;
  for (let v = 2; v <= n; v++) {
    const d = Math.abs(total[1] - 2 * total[v]);
    if (d < gap) {
      gap = d;
      best = v;
    }
  }
  return [best, gap];
}

const n = data[0];
const people = [0, ...data.slice(1, 1 + n)];
const parent = [0, 0, ...data.slice(1 + n)];
console.log(evenBridge(n, parent, people).join(" "));
