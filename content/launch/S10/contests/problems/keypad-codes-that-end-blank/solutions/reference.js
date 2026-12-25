const data = require("fs").readFileSync(0, "utf8").trim();
const MOD = 1000000007;

// n is the upper limit as a string. Return the count modulo MOD.
function blankCodes(n) {
  const size = n.length;
  const screen = [];
  const depth = [];
  const top = [];
  for (const ch of n) {
    depth.push(screen.length);
    top.push(screen.length ? Number(screen[screen.length - 1]) : -1);
    if (screen.length && screen[screen.length - 1] === ch) screen.pop();
    else screen.push(ch);
  }
  let total = screen.length === 0 ? 1 : 0;
  let row = new Array(size + 2).fill(0);
  let next = new Array(size + 2).fill(0);
  row[0] = 1;
  for (let r = 0; r < size; r++) {
    const i = size - 1 - r;
    const h = depth[i];
    const low = i === 0 ? 1 : 0;
    const digit = Number(n[i]);
    total = (total + (digit - low) * row[h + 1]) % MOD;
    if (h && low <= top[i] && top[i] < digit) total = (total + row[h - 1] - row[h + 1] + MOD) % MOD;
    if (r % 2 === 1 && r + 1 < size) total = (total + 9 * row[1]) % MOD;
    next[0] = (10 * row[1]) % MOD;
    for (let d = 1; d <= size; d++) next[d] = (row[d - 1] + 9 * row[d + 1]) % MOD;
    [row, next] = [next, row];
  }
  return total;
}

console.log(blankCodes(data));
