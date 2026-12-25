const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function rootOf(parent, x) {
  while (parent[x] !== x) {
    parent[x] = parent[parent[x]];
    x = parent[x];
  }
  return x;
}

function shiftGaps(n, cables) {
  const parent = new Int32Array(n + 1).map((_, i) => i);
  const degree = new Int32Array(n + 1);
  const odd = new Int32Array(n + 1);
  const parity = new Int32Array(n + 1);
  let oddBoxes = 0;
  let stuck = 0;
  const answers = [];
  for (const [u, v] of cables) {
    const a = rootOf(parent, u);
    const b = rootOf(parent, v);
    if (!odd[a] && parity[a]) stuck--;
    if (a !== b) {
      if (!odd[b] && parity[b]) stuck--;
      parent[b] = a;
      odd[a] += odd[b];
      parity[a] ^= parity[b];
    }
    for (const box of [u, v]) {
      const change = ++degree[box] % 2 ? 1 : -1;
      odd[a] += change;
      oddBoxes += change;
    }
    parity[a] ^= 1;
    if (!odd[a] && parity[a]) stuck++;
    answers.push(oddBoxes + 2 * stuck);
  }
  return answers;
}

const n = data[0];
const m = data[1];
const cables = [];
for (let i = 0; i < m; i++) cables.push([data[2 + 2 * i], data[3 + 2 * i]]);
console.log(shiftGaps(n, cables).join(" "));
