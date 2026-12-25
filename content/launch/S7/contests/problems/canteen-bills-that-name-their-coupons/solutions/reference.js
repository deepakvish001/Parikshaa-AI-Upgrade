const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// v holds the coupon values. Return how many bills exactly one set can pay.
function clearBills(v) {
  const sum = v.reduce((a, c) => a + c, 0);
  const ways = new Uint8Array(sum + 1);
  ways[0] = 1;
  let top = 0;
  for (const c of v) {
    top += c;
    for (let s = top; s >= c; s--) ways[s] = Math.min(2, ways[s] + ways[s - c]);
  }
  let clear = 0;
  for (let s = 1; s <= sum; s++) if (ways[s] === 1) clear++;
  return clear;
}

console.log(String(clearBills(data.slice(1))));
