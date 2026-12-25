const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const edges = new Set();
let used = 0;
let limit = 0;

function ask(a, b) {
  if (++used > limit) {
    console.log("Too many questions");
    process.exit(0);
  }
  return edges.has(a * 100000 + b);
}

function findKingpin(n) {
  const line = [];
  for (let i = 1; i <= n; i++) line.push(i);
  const outBy = new Int32Array(n + 1);
  const knew = new Uint8Array(n + 1);
  let head = 0;
  while (line.length - head > 1) {
    const a = line[head++];
    const b = line[head++];
    let w = a;
    let lost = b;
    if (ask(a, b)) {
      w = b;
      lost = a;
      knew[lost] = 1;
    }
    outBy[lost] = w;
    line.push(w);
  }
  const k = line[head];
  for (let x = 1; x <= n; x++) {
    if (x === k) continue;
    const met = outBy[x] === k;
    if (!(met && !knew[x]) && ask(k, x)) return -1;
    if (!(met && knew[x]) && !ask(x, k)) return -1;
  }
  return k;
}

const n = data[0];
const m = data[1];
for (let i = 0; i < m; i++) edges.add(data[2 + 2 * i] * 100000 + data[3 + 2 * i]);
limit = 3 * (n - 1) - (31 - Math.clz32(n));
console.log(findKingpin(n));
