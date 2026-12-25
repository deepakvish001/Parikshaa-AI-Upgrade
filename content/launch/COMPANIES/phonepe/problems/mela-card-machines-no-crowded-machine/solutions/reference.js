const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// parent[i] and value[i] for stall i (index 0 unused). Return [total, machines].
function placeMachines(n, parent, value) {
  const offT = new Array(n + 1).fill(0), offC = new Array(n + 1).fill(0);
  const onT = value.slice(), onC = new Array(n + 1).fill(-1);
  const gainT = new Array(n + 1).fill(-Infinity), gainC = new Array(n + 1).fill(0);
  const better = (at, ac, bt, bc) => at > bt || (at === bt && ac > bc);
  for (let v = n; v >= 1; v--) {
    let bt = offT[v], bc = offC[v];
    if (better(onT[v], onC[v], bt, bc)) [bt, bc] = [onT[v], onC[v]];
    if (gainT[v] !== -Infinity && better(onT[v] + gainT[v], onC[v] + gainC[v], bt, bc)) {
      bt = onT[v] + gainT[v];
      bc = onC[v] + gainC[v];
    }
    if (v === 1) return [bt, -bc];
    const p = parent[v];
    const st = onT[v] - offT[v], sc = onC[v] - offC[v];
    onT[p] += offT[v];
    onC[p] += offC[v];
    offT[p] += bt;
    offC[p] += bc;
    if (better(st, sc, gainT[p], gainC[p])) [gainT[p], gainC[p]] = [st, sc];
  }
  return [0, 0];
}

const n = data[0];
const value = [0, ...data.slice(1, n + 1)];
const parent = [0, 0, ...data.slice(n + 1)];
console.log(placeMachines(n, parent, value).join(" "));
