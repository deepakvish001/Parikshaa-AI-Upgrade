const lines = require("fs").readFileSync(0, "utf8").split("\n");

function toPaise(text) {
  const m = /^(-?)([0-9]+)(?:\.([0-9]{1,2}))?$/.exec(text.trim());
  if (m === null) return null;
  return BigInt(m[1] + m[2]) * 100n + BigInt((m[3] || "").padEnd(2, "0"));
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
