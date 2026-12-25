const lines = require("fs").readFileSync(0, "utf8").split("\n");

function sameRecord(a, b) {
  if (Array.isArray(a) || Array.isArray(b)) {
    if (!Array.isArray(a) || !Array.isArray(b) || a.length !== b.length) return false;
    for (let i = 0; i < a.length; i++) if (!sameRecord(a[i], b[i])) return false;
    return true;
  }
  if (typeof a === "bigint" && typeof b === "number") return sameRecord(b, a);
  if (typeof a === "number" && typeof b === "bigint") {
    return Number.isInteger(a) && !Object.is(a, -0) && BigInt(a) === b;
  }
  return String(a) === String(b);
}

function build(words, pos) {
  const w = words[pos.i++];
  if (w === "A") {
    const k = Number(words[pos.i++]);
    const arr = [];
    for (let i = 0; i < k; i++) arr.push(build(words, pos));
    return arr;
  }
  if (w === "T") return true;
  if (w === "F") return false;
  if (w === "N") return null;
  if (w === "U") return undefined;
  const body = w.slice(2);
  if (w[0] === "n") return Number(body);
  if (w[0] === "b") return BigInt(body);
  return body;
}

const t = Number(lines[0]);
const out = [];
for (let c = 0; c < t; c++) {
  const a = build(lines[1 + 2 * c].trim().split(" "), { i: 0 });
  const b = build(lines[2 + 2 * c].trim().split(" "), { i: 0 });
  out.push(sameRecord(a, b) ? "SAME" : "DIFFERENT");
}
console.log(out.join("\n"));
