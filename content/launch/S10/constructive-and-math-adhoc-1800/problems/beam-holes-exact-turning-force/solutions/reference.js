const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the weights for holes 1..n with total pull t, or [-1].
function placeStones(n, t) {
  const big = BigInt(n);
  const least = Number((big * (big + 1n) * (big + 2n)) / 6n);
  const most = Number((big * (big + 1n) * (2n * big + 1n)) / 6n);
  if (t < least || t > most) return [-1];
  const res = new Array(n).fill(0);
  let low = 1, s = n;
  while (s > 4) {
    const rest = t - s * s;
    if (rest >= ((s - 1) * s * (s + 1)) / 6) {
      res[s - 1] = low + s - 1;
      t = rest;
    } else {
      res[s - 1] = low;
      low++;
      t -= (s * (s + 1)) / 2;
    }
    s--;
  }
  for (let code = 0; code < s ** s; code++) {
    let value = code, seen = 0, total = 0, good = true;
    const pick = [];
    for (let i = 0; i < s; i++) {
      const d = value % s;
      value = Math.floor(value / s);
      if ((seen >> d) & 1) good = false;
      seen |= 1 << d;
      pick.push(d + 1);
      total += (i + 1) * (d + 1);
    }
    if (good && total === t) {
      for (let i = 0; i < s; i++) res[i] = low + pick[i] - 1;
      return res;
    }
  }
  return [-1];
}

console.log(placeStones(data[0], data[1]).join(" "));
