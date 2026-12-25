const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function firstKnown(n, notes, asks) {
  const up = new Int32Array(n + 1);
  const when = new Int32Array(n + 1).fill(1000000000);
  const flip = new Int32Array(n + 1);
  const group = new Int32Array(n + 1).fill(1);
  for (let i = 0; i <= n; i++) up[i] = i;
  notes.forEach(([u, v, t], i) => {
    let a = u;
    let b = v;
    let side = t === "O" ? 1 : 0;
    while (up[a] !== a) {
      side ^= flip[a];
      a = up[a];
    }
    while (up[b] !== b) {
      side ^= flip[b];
      b = up[b];
    }
    if (a !== b) {
      if (group[a] < group[b]) [a, b] = [b, a];
      up[b] = a;
      when[b] = i + 1;
      flip[b] = side;
      group[a] += group[b];
    }
  });
  return asks.map(([x, y]) => {
    let last = 0;
    let side = 0;
    while (x !== y) {
      if (when[x] > when[y]) [x, y] = [y, x];
      if (up[x] === x) break;
      last = Math.max(last, when[x]);
      side ^= flip[x];
      x = up[x];
    }
    return x === y ? `${last} ${side ? "O" : "S"}` : "-1";
  });
}

const n = Number(data[0]);
const m = Number(data[1]);
const q = Number(data[2]);
const notes = [];
for (let i = 0; i < m; i++) notes.push([Number(data[3 + 3 * i]), Number(data[4 + 3 * i]), data[5 + 3 * i]]);
const asks = [];
for (let i = 0, at = 3 + 3 * m; i < q; i++) asks.push([Number(data[at + 2 * i]), Number(data[at + 2 * i + 1])]);
console.log(firstKnown(n, notes, asks).join("\n"));
