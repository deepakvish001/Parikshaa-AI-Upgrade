// 10^18 is far above Number.MAX_SAFE_INTEGER (2^53 - 1), so numbers become BigInt.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// JavaScript is not typed, so one function already works for BigInt and string.
function bigger(a, b) {
  return a < b ? b : a;
}

const t = Number(data[0]);
const out = [];
for (let i = 0; i < t; i++) {
  const kind = data[1 + 3 * i], x = data[2 + 3 * i], y = data[3 + 3 * i];
  if (kind === "num") out.push(bigger(BigInt(x), BigInt(y)).toString());
  else out.push(bigger(x, y));
}
process.stdout.write(out.join("\n") + "\n");
