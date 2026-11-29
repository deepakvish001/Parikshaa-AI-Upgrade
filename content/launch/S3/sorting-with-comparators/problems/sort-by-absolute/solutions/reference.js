const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
const v = [];
for (let i = 0; i < n; i++) v.push(Number(data[1 + i]));
// Numbers are doubles, so Math.abs(-2147483648) is exactly 2147483648. Size first, then value.
v.sort((a, b) => {
  const sa = Math.abs(a);
  const sb = Math.abs(b);
  if (sa !== sb) return sa - sb;
  return a - b;
});
process.stdout.write(v.join(" ") + "\n");
