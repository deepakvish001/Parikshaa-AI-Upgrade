const [m, target] = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

const memo = new Int8Array(1 << 20); // 0 unknown, 1 win, 2 lose
function win(m, used, need) {
  if (memo[used]) return memo[used] === 1;
  let res = false;
  for (let x = 1; x <= m && !res; x++) {
    const bit = 1 << (x - 1);
    if (used & bit) continue;
    if (x >= need || !win(m, used | bit, need - x)) res = true;
  }
  memo[used] = res ? 1 : 2;
  return res;
}
// Return true if the first player can force a win.
function canWin(m, target) {
  if ((m * (m + 1)) / 2 < target) return false;
  return win(m, 0, target);
}

console.log(canWin(m, target) ? "YES" : "NO");
