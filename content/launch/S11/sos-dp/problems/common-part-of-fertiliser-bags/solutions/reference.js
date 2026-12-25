const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function countBases(m, a) {
  const size = 1 << m;
  const common = new Int32Array(size).fill(-1);
  for (const x of a) common[x] = x;
  for (let b = 0; b < m; b++)
    for (let v = 0; v < size; v++)
      if (!((v >> b) & 1)) common[v] &= common[v | (1 << b)];
  let total = 0;
  for (let v = 0; v < size; v++) if (common[v] === v) total++;
  return total;
}

console.log(countBases(data[1], data.slice(2)));
