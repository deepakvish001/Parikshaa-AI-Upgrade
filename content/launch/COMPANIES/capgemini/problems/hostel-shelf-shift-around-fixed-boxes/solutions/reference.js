const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// k is a BigInt
function rotateFree(a, bolted, k) {
  const freeAt = [];
  for (let i = 0; i < a.length; i++) if (bolted[i] === ".") freeAt.push(i);
  const m = freeAt.length;
  if (m === 0) return;
  const values = freeAt.map((i) => a[i]);
  const shift = Number(k % BigInt(m));
  for (let i = 0; i < m; i++) a[freeAt[(i + shift) % m]] = values[i];
}

const n = Number(data[0]);
const a = data.slice(2, 2 + n).map(Number);
rotateFree(a, data[2 + n], BigInt(data[1]));
console.log(a.join(" "));
