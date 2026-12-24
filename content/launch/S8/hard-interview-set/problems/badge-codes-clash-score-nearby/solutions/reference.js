const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function strongPairs(code, d, k) {
  const have = [];
  for (let b = 0; b < 17; b++) have.push(new Int32Array(1 << (17 - b)));
  let total = 0;
  for (let j = 0; j < code.length; j++) {
    const x = code[j];
    if (j > d) for (let b = 0; b < 17; b++) have[b][code[j - d - 1] >> b]--;
    for (let b = 16; b >= 0; b--) if (!((k >> b) & 1)) total += have[b][(x >> b) ^ (k >> b) ^ 1];
    total += have[0][x ^ k];
    for (let b = 0; b < 17; b++) have[b][x >> b]++;
  }
  return total;
}

const [n, d, k] = data;
console.log(String(strongPairs(data.slice(3), d, k)));
