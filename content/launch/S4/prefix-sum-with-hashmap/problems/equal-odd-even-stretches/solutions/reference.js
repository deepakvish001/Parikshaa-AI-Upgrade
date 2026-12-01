const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0];
// The answer is at most about 10^10, far below 2^53, so a plain Number holds it exactly.
// cnt.get(b) = how many earlier balances (odd - even so far) equal b; bal[0] = 0 gives {0: 1}
const cnt = new Map();
cnt.set(0, 1);
let bal = 0;
let ans = 0;
for (let i = 1; i <= n; i++) {
  bal += data[i] % 2 !== 0 ? 1 : -1; // odd: +1, even: -1 (-7 % 2 is -1, still odd)
  const c = cnt.get(bal) || 0;
  ans += c;
  cnt.set(bal, c + 1);
}
process.stdout.write(ans + "\n");
