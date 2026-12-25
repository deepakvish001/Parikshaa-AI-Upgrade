const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// lo and hi are strings of digits. Return the count modulo 1000000007.
function countVanishing(lo, hi) {
  const MOD = 1000000007;
  const longest = hi.length;
  const g = [new Float64Array(longest + 2)];
  g[0][0] = 1;
  for (let r = 1; r <= longest; r++) {
    const last = g[r - 1];
    const row = new Float64Array(longest + 2);
    row[0] = (10 * last[1]) % MOD;
    for (let h = 1; h <= longest; h++) row[h] = (9 * last[h + 1] + last[h - 1]) % MOD;
    g.push(row);
  }
  const walk = (n, withItself) => {
    const size = n.length;
    let total = 0;
    for (let length = 2; length < size; length += 2) total = (total + 9 * g[length - 1][1]) % MOD;
    if (size % 2) return total;
    const stack = [];
    for (let i = 0; i < size; i++) {
      const x = Number(n[i]);
      let add = 0;
      for (let d = i === 0 ? 1 : 0; d < x; d++) {
        const h = stack.length;
        add += g[size - 1 - i][h > 0 && stack[h - 1] === d ? h - 1 : h + 1];
      }
      total = (total + add) % MOD;
      if (stack.length && stack[stack.length - 1] === x) stack.pop();
      else stack.push(x);
    }
    if (withItself && stack.length === 0) total = (total + 1) % MOD;
    return total;
  };
  return (walk(hi, true) - walk(lo, false) + MOD) % MOD;
}

console.log(countVanishing(data[0], data[1]));
