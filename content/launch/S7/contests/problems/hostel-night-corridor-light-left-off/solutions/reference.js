const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// floor holds one string per row. Return the number of paths that end with the light off.
function darkWays(floor) {
  const mod = 1000000007;
  const cols = floor[0].length;
  const off = new Array(cols).fill(0);
  const on = new Array(cols).fill(0);
  for (let i = 0; i < floor.length; i++) {
    for (let j = 0; j < cols; j++) {
      let a = off[j], b = on[j];
      if (i === 0 && j === 0) a = 1;
      if (j > 0) {
        a = (a + off[j - 1]) % mod;
        b = (b + on[j - 1]) % mod;
      }
      const cell = floor[i][j];
      if (cell === "#") a = b = 0;
      else if (cell === "S") [a, b] = [b, a];
      off[j] = a;
      on[j] = b;
    }
  }
  return off[cols - 1];
}

console.log(String(darkWays(data.slice(2))));
