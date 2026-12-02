const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);
const n = Number(data[0]);
// Every mask is below 2^30, so JavaScript's 32-bit bit operators are exact here.
let allAnd = Number(data[1]); // start from a real user, not from 0
let seen = 0; // features that at least 1 user has
let more = 0; // features that at least 2 users have
for (let i = 1; i <= n; i++) {
  const m = Number(data[i]);
  allAnd &= m;
  more |= seen & m;
  seen |= m;
}
let once = seen & ~more;
let count = 0;
while (once !== 0) {
  once &= once - 1; // clears the lowest set bit
  count++;
}
process.stdout.write(allAnd + " " + seen + " " + count + "\n");
