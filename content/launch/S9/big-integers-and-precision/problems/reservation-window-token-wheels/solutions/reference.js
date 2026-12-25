const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// k holds the decimal digits of the number of presses. Return the wheels after k presses.
function afterPresses(size, now, k) {
  let carry = BigInt(k);
  const result = now.slice();
  for (let i = size.length - 1; i >= 0; i--) {
    const wheel = BigInt(size[i]);
    const value = carry + BigInt(result[i]);
    result[i] = Number(value % wheel);
    carry = value / wheel;
  }
  return result;
}

const n = Number(data[0]);
const size = data.slice(1, n + 1).map(Number);
const now = data.slice(n + 1, 2 * n + 1).map(Number);
console.log(afterPresses(size, now, data[2 * n + 1]).join(" "));
