const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function auditLedger(entries) {
  // TODO: your code here
  return ["0", "0", "0"];
}

const n = Number(data[0]);
console.log(auditLedger(data.slice(1, n + 1)).join(" "));
