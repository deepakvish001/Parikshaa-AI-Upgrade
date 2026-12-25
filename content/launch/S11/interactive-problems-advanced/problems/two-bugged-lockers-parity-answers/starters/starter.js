const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const hidden = [0, 0];
let used = 0;
let limit = 0;

function ask(l, r, bit) {
  if (++used > limit) {
    console.log("Too many questions");
    process.exit(0);
  }
  let odd = 0;
  for (const x of hidden) if (l <= x && x <= r && (bit < 0 || (x >> bit) & 1)) odd ^= 1;
  return odd;
}

function findPair(n) {
  // TODO: your code here
  return [0, 0];
}

for (let i = 0; i < data[0]; i++) {
  const n = data[1 + 3 * i];
  hidden[0] = data[2 + 3 * i];
  hidden[1] = data[3 + 3 * i];
  used = 0;
  limit = 2 * (32 - Math.clz32(n));
  console.log(findPair(n).join(" "));
}
