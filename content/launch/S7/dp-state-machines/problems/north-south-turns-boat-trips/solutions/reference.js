const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function bestSeasonCatch(n, k, north, south) {
  const home = new Array(k + 1).fill(-1e12);
  const sea = new Array(k + 1).fill(-1e12);
  home[0] = 0;
  for (let i = 0; i < n; i++) {
    for (let j = k; j >= 1; j--) {
      const gain = j % 2 === 1 ? north[i] : south[i];
      const old = sea[j];
      sea[j] = Math.max(old, home[j - 1]) + gain;
      home[j] = Math.max(home[j], old);
    }
  }
  return Math.max(...home, ...sea);
}

const n = data[0];
console.log(bestSeasonCatch(n, data[1], data.slice(2, n + 2), data.slice(n + 2)));
