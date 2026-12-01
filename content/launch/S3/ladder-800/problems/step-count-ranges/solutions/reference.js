// Days reach 10^12 and totals 10^17, past 2^53: the maths is done in BigInt.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const pre = [0n];
for (let j = 0; j < 7; j++) pre.push(pre[j] + BigInt(data[j]));
const week = pre[7];
const q = Number(data[7]);
const upto = (x) => (x / 7n) * week + pre[Number(x % 7n)];
const out = [];
for (let qi = 0; qi < q; qi++) {
  const l = BigInt(data[8 + 2 * qi]);
  const r = BigInt(data[9 + 2 * qi]);
  out.push(String(upto(r) - upto(l - 1n)));
}
process.stdout.write(out.join("\n") + "\n");
