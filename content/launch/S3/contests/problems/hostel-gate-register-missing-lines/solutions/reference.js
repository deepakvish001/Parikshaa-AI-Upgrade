const log = require("fs").readFileSync(0, "utf8").trim();

// log is the register, one 'I' or 'O' for each line.
function missingLines(log) {
  let added = 0;
  let inside = true;
  for (const ch of log) {
    if ((ch === "I") === inside) added++;
    inside = ch === "I";
  }
  if (!inside) added++;
  return added;
}

console.log(missingLines(log));
