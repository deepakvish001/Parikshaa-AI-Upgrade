// Possible exactly when |x - y| <= 1; alternate, starting with the bigger count.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const t = Number(data[0]);
const out = [];
for (let k = 0; k < t; k++) {
  const x = Number(data[1 + 2 * k]);
  const y = Number(data[2 + 2 * k]);
  if (Math.abs(x - y) > 1) {
    out.push("NO");
    continue;
  }
  const first = x >= y ? "a" : "b";
  const second = x >= y ? "b" : "a";
  const n = x + y;
  out.push("YES");
  out.push((first + second).repeat(Math.floor(n / 2)) + (n % 2 === 1 ? first : ""));
}
process.stdout.write(out.join("\n") + "\n");
