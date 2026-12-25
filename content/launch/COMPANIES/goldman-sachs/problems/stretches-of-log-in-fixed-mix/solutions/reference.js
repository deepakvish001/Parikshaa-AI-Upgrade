function countStretches(s, x, y, z) {
  let buys = 0, sells = 0, refunds = 0, total = 0;
  const seen = new Map([["0,0", 1]]);
  for (const ch of s) {
    if (ch === "B") buys++;
    else if (ch === "S") sells++;
    else refunds++;
    const key = (y * buys - x * sells) + "," + (z * sells - y * refunds);
    const before = seen.get(key) || 0;
    total += before;
    seen.set(key, before + 1);
  }
  return total;
}

const words = require("fs").readFileSync(0, "utf8").trim().split(/\s+/);
console.log(countStretches(words[3], Number(words[0]), Number(words[1]), Number(words[2])));
