const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// n is a BigInt, k[i] is the step of round i+1. Return the token number as decimal text.
function originalToken(n, k) {
  let x = n;
  for (let i = k.length - 1; i >= 0; i--) {
    x += (x - 1n) / BigInt(k[i] - 1);
  }
  return x.toString();
}

const n = BigInt(data[0]);
const k = data.slice(2, 2 + Number(data[1])).map(Number);
console.log(originalToken(n, k));
