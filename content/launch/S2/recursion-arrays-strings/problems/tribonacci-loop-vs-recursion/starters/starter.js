const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

const MOD = 1000000007;

// Return T(n) % MOD, where T(0) = 0, T(1) = 1, T(2) = 1, T(n) = T(n - 1) + T(n - 2) + T(n - 3).
// n can be 10^5: plain recursion is far too slow. Use a loop that keeps only the last three values,
// and take % MOD after every addition.
function tribMod(n) {
  // TODO: your code here
  return 0;
}

const t = Number(data[0]);
const out = [];
for (let k = 0; k < t; k++) {
  out.push(String(tribMod(Number(data[1 + k]))));
}
process.stdout.write(out.join("\n") + "\n");
