const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = BigInt(data[0]);
const pairs2 = n * (n - 1n);   // up to about 4 * 10^18: BigInt keeps it exact
const shakes = pairs2 / 2n;
console.log(shakes.toString());
