const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function countLines(n, a, b) {
  const MOD = 1000000007;
  if (n === 1) return 1;
  const table = (k) => Array.from({ length: k }, () => new Int32Array(n));
  let up = table(a), down = table(b), nu = table(a), nd = table(b);
  up[0][1] = 1;
  down[0][0] = 1;
  for (let size = 3; size <= n; size++) {
    const old = size - 1;
    for (let k = 0; k < a; k++) {
      let run = 0;
      for (let s = 0; s < size; s++) {
        nu[k][s] = run;
        if (s === old) break;
        if (k) run = (run + up[k - 1][s]) % MOD;
        else for (let j = 0; j < b; j++) run = (run + down[j][s]) % MOD;
      }
    }
    for (let k = 0; k < b; k++) {
      let run = 0;
      for (let s = old; s >= 0; s--) {
        if (s < old) {
          if (k) run = (run + down[k - 1][s]) % MOD;
          else for (let j = 0; j < a; j++) run = (run + up[j][s]) % MOD;
        }
        nd[k][s] = run;
      }
    }
    [up, nu] = [nu, up];
    [down, nd] = [nd, down];
  }
  let total = 0;
  for (const row of up.concat(down)) for (const x of row) total = (total + x) % MOD;
  return total;
}

console.log(countLines(data[0], data[1], data[2]));
