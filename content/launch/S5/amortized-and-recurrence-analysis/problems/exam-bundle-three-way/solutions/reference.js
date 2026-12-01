const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// memo.get(n) = work(n), shared by all queries. n stays below 2^53, so it can be a Number key,
// but work(n) reaches about 3.4 * 10^16, above 2^53, so the values are BigInt.
const memo = new Map();
memo.set(0, 0n);

// A bundle of n sheets: n minutes of its own, then the three smaller bundles.
function work(n) {
  const known = memo.get(n);
  if (known !== undefined) return known;
  const res = BigInt(n) + work(Math.floor(n / 2)) + work(Math.floor(n / 3)) + work(Math.floor(n / 6));
  memo.set(n, res);
  return res;
}

const t = Number(data[0]);
const out = [];
for (let q = 0; q < t; q++) {
  out.push(work(Number(data[1 + q])).toString());
}
process.stdout.write(out.join("\n") + "\n");
