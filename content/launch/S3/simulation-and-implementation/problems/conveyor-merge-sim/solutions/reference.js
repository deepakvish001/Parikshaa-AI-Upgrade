// Merge the 2 belts by arrival time (belt 1 first on a tie). The station starts each parcel at
// max(free time, arrival); the difference is an idle stretch. Times reach about 10^17, past
// 2^53, so every time is a BigInt.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
let pos = 0;
const n1 = Number(data[pos++]);
const n2 = Number(data[pos++]);
const a1 = [], s1 = [], a2 = [], s2 = [];
let t = 0n;
for (let i = 0; i < n1; i++) { t += BigInt(data[pos++]); a1.push(t); s1.push(BigInt(data[pos++])); }
t = 0n;
for (let j = 0; j < n2; j++) { t += BigInt(data[pos++]); a2.push(t); s2.push(BigInt(data[pos++])); }
const f1 = new Array(n1), f2 = new Array(n2);
let i = 0, j = 0;
let cur = 0n, longest = 0n;
while (i < n1 || j < n2) {
  const one = i < n1 && (j === n2 || a1[i] <= a2[j]);
  const arrive = one ? a1[i] : a2[j];
  const size = one ? s1[i] : s2[j];
  const start = cur > arrive ? cur : arrive;
  if (start - cur > longest) longest = start - cur;
  cur = start + size;
  if (one) f1[i++] = cur;
  else f2[j++] = cur;
}
const out = [];
for (const f of f1) out.push(f.toString());
for (const f of f2) out.push(f.toString());
out.push(longest.toString());
process.stdout.write(out.join("\n") + "\n");
