const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function wholeRoot(v) {
  let r = BigInt(Math.floor(Math.sqrt(Number(v))));
  while (r * r > v) r--;
  while ((r + 1n) * (r + 1n) <= v) r++;
  return r;
}

// n and k are BigInt values.
function floorSide(n, k) {
  const top = 9 * wholeRoot(n).toString().length;
  for (let s = top; s >= 1; s--) {
    const rest = n - k * BigInt(s);
    if (rest <= 0n) continue;
    const x = wholeRoot(rest);
    if (x * x === rest) {
      let digits = 0;
      for (const ch of x.toString()) digits += Number(ch);
      if (digits === s) return x;
    }
  }
  return -1n;
}

const out = [];
for (let i = 0; i < Number(data[0]); i++) {
  out.push(floorSide(BigInt(data[1 + 2 * i]), BigInt(data[2 + 2 * i])).toString());
}
console.log(out.join("\n"));
