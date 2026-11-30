// a * d can reach 10^18, far above 2^53, so the cross products are BigInt.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
const fr = [];
for (let k = 0; k < n; k++) fr.push({ a: BigInt(data[1 + 2 * k]), b: BigInt(data[2 + 2 * k]), id: k + 1 });
fr.sort((x, y) => {
  const left = x.a * y.b;
  const right = y.a * x.b;
  if (left !== right) return left < right ? -1 : 1;
  return x.id - y.id;
});
process.stdout.write(fr.map((f) => f.id).join(" ") + "\n");
