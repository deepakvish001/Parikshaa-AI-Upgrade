const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// farm[i] is row i: "." dry, "#" muddy. Return the number of ways modulo 10^9+7.
function countRoutes(farm, jump) {
  const mod = 1000000007;
  const n = farm.length;
  const m = farm[0].length;
  const ways = [];
  const down = new Array(m).fill(0);
  for (let i = 0; i < n; i++) {
    const here = new Array(m).fill(0);
    let side = 0;
    for (let j = 0; j < m; j++) {
      if (j > jump) side -= here[j - jump - 1];
      if (i > jump) down[j] -= ways[i - jump - 1][j];
      if (farm[i][j] === ".") here[j] = i === 0 && j === 0 ? 1 : (side + down[j]) % mod;
      side += here[j];
      down[j] += here[j];
    }
    ways.push(here);
  }
  return ways[n - 1][m - 1];
}

const n = Number(data[0]);
console.log(countRoutes(data.slice(3, 3 + n), Number(data[2])));
