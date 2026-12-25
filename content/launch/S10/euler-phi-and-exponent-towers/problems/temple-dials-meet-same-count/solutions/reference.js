const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// groups is a list of lists of dial sizes. Return a list of [marks, total] pairs.
function meetDials(groups) {
  let top = 1;
  for (const g of groups) for (const v of g) if (v > top) top = v;
  const phi = new Int32Array(top + 1);
  const depth = new Int32Array(top + 1);
  for (let i = 0; i <= top; i++) phi[i] = i;
  for (let p = 2; p <= top; p++) {
    if (phi[p] === p)
      for (let x = p; x <= top; x += p) phi[x] -= phi[x] / p;
  }
  for (let x = 2; x <= top; x++) depth[x] = depth[phi[x]] + 1;
  return groups.map((group) => {
    let x = group[0];
    let total = 0;
    for (let y of group) {
      total += depth[y];
      while (x !== y) {
        if (x > y) x = phi[x];
        else y = phi[y];  // viz: right
      }
    }
    return [x, total - group.length * depth[x]];
  });
}

let at = 1;
const groups = [];
for (let i = 0; i < data[0]; i++) {
  groups.push(data.slice(at + 1, at + 1 + data[at]));
  at += 1 + data[at];
}
console.log(meetDials(groups).map((a) => a.join(" ")).join("\n"));
