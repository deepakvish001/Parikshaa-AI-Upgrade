const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function countPlaces(n, breaks, asks) {
  const parent = new Int32Array(n + 2);
  const length = new Int32Array(n + 2);
  const howMany = new Int32Array(n + 1);
  const total = new Int32Array(n + 1);
  let runs = 0;
  let rollers = 0;
  const find = (v) => {
    while (parent[v] !== v) {
      parent[v] = parent[parent[v]];
      v = parent[v];
    }
    return v;
  };
  const note = (len, sign) => {
    runs += sign;
    rollers += sign * len;
    for (let i = len; i <= n; i += i & -i) {
      howMany[i] += sign;
      total[i] += sign * len;
    }
  };
  const join = (v) => {
    parent[v] = v;
    length[v] = 1;
    for (let side = v - 1; side <= v + 1; side += 2) {
      if (side < 1 || side > n || parent[side] === 0) continue;
      const other = find(side);
      note(length[other], -1);
      parent[other] = v;
      length[v] += length[other];
    }
    note(length[v], 1);
  };
  const broken = new Uint8Array(n + 1);
  for (const b of breaks) broken[b] = 1;
  for (let v = 1; v <= n; v++) if (!broken[v]) join(v);
  let now = breaks.length;
  const order = asks.map((_, i) => i).sort((x, y) => asks[y][0] - asks[x][0]);
  const answers = new Array(asks.length);
  for (const i of order) {
    const [t, need] = asks[i];
    while (now > t) join(breaks[--now]);
    let shortRuns = 0;
    let shortTotal = 0;
    for (let j = need - 1; j > 0; j -= j & -j) {
      shortRuns += howMany[j];
      shortTotal += total[j];
    }
    answers[i] = rollers - shortTotal - (need - 1) * (runs - shortRuns);
  }
  return answers;
}

const n = data[0];
const m = data[1];
const q = data[2];
const breaks = data.slice(3, 3 + m);
const asks = [];
for (let i = 0; i < q; i++) asks.push([data[3 + m + 2 * i], data[4 + m + 2 * i]]);
console.log(countPlaces(n, breaks, asks).join("\n"));
