const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// parent[i] is the bag around bag i (i >= 2); weight[i] for i = 1..n.
function heavyBags(n, limit, parent, weight) {
  const total = weight.slice();
  for (let bag = n; bag >= 2; bag--) total[parent[bag]] += total[bag];
  let heavy = 0;
  for (let bag = 1; bag <= n; bag++) if (total[bag] > limit) heavy++;
  return heavy;
}

const n = data[0];
const limit = data[1];
const weight = [0, ...data.slice(2, 2 + n)];
const parent = [0, 0, ...data.slice(2 + n)];
console.log(heavyBags(n, limit, parent, weight));
