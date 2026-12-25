const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function fairRoutes(r, c, k, fish) {
  const mod = 1000000007;
  const row = [];
  for (let i = 0; i < r; i++) {
    for (let j = 0; j < c; j++) {
      const cur = new Array(k).fill(0);
      const add = fish[i][j] % k;
      if (i === 0 && j === 0) cur[add] = 1;
      else {
        for (let m = 0; m < k; m++) {
          let v = i > 0 ? row[j][m] : 0;
          if (j > 0) v += row[j - 1][m];
          cur[(m + add) % k] = v % mod;
        }
      }
      row[j] = cur;
    }
  }
  return row[c - 1][0];
}

const [r, c, k] = data;
const fish = [];
for (let i = 0; i < r; i++) fish.push(data.slice(3 + i * c, 3 + (i + 1) * c));
console.log(fairRoutes(r, c, k, fish));
