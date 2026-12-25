const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function auditLedger(entries) {
  const limit = BigInt(Number.MAX_SAFE_INTEGER);
  let total = 0n, best = null, unsafe = 0;
  for (const text of entries) {
    const v = BigInt(Number(text));
    total += v;
    if (best === null || v > best) best = v;
    if (v > limit || v < -limit) unsafe++;
  }
  return [String(total), String(best), String(unsafe)];
}

const n = Number(data[0]);
console.log(auditLedger(data.slice(1, n + 1)).join(" "));
