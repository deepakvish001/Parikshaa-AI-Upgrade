const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function bestSeason(n, comedy, drama) {
  let off = 0, com = 0, dra = 0;
  for (let i = 0; i < n; i++) {
    [off, com, dra] = [Math.max(off, com, dra), comedy[i] + Math.max(off, dra), drama[i] + Math.max(off, com)];
  }
  return Math.max(off, com, dra);
}

const n = data[0];
console.log(bestSeason(n, data.slice(1, n + 1), data.slice(n + 1)));
