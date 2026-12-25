const lines = require("fs").readFileSync(0, "utf8").split("\n");

function toPaise(text) {
  const x = Number(text);
  if (Number.isNaN(x) || !Number.isFinite(x)) return null;
  return BigInt(Math.round(x * 100));
}

const n = Number(lines[0]);
const out = [];
let total = 0n;
for (let i = 1; i <= n; i++) {
  const paise = toPaise((lines[i] || "").split("_").join(" "));
  if (paise === null) out.push("INVALID");
  else {
    total += paise;
    out.push(String(paise));
  }
}
out.push("TOTAL " + total);
console.log(out.join("\n"));
