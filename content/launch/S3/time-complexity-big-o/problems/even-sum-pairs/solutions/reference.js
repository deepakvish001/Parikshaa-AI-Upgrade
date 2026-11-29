// Two numbers have an even sum exactly when they have the same parity.
// The answer is at most about 2 * 10^10, well below 2^53, so plain Numbers are exact here.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
let even = 0;
let odd = 0;
for (let i = 0; i < n; i++) {
  if (Number(data[1 + i]) % 2 === 0) even++;
  else odd++;
}
const pairs = (even * (even - 1)) / 2 + (odd * (odd - 1)) / 2;
process.stdout.write(String(pairs) + "\n");
