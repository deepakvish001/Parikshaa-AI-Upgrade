const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function root(parent, x) {
  while (parent[x] !== x) {
    parent[x] = parent[parent[x]];
    x = parent[x];
  }
  return x;
}

// cables[i] is [a, b]. Return [first wasted cable or -1, number of wasted cables].
function loopCables(n, cables) {
  const parent = Array.from({ length: n + 1 }, (_, i) => i);
  const size = new Array(n + 1).fill(1);
  let first = -1;
  let wasted = 0;
  for (let i = 0; i < cables.length; i++) {
    let ra = root(parent, cables[i][0]);
    let rb = root(parent, cables[i][1]);
    if (ra === rb) {
      wasted++;
      if (first === -1) first = i + 1;
    } else {
      if (size[ra] < size[rb]) [ra, rb] = [rb, ra];
      parent[rb] = ra;
      size[ra] += size[rb];
    }
  }
  return [first, wasted];
}

const n = data[0];
const cables = [];
for (let i = 0; i < data[1]; i++) cables.push([data[2 + 2 * i], data[3 + 2 * i]]);
console.log(loopCables(n, cables).join(" "));
