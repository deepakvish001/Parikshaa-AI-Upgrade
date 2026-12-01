const lines = require("fs").readFileSync(0, "utf8").split("\n");
const n = Number(lines[0]);
const LOW = -2147483648, HIGH = 2147483647;
const out = [];
for (let t = 1; t <= n; t++) {
  const line = lines[t];
  let i = 0;
  while (i < line.length && line[i] === " ") i++; // skip the leading spaces
  let sign = 1;
  if (i < line.length && (line[i] === "+" || line[i] === "-")) {
    if (line[i] === "-") sign = -1;
    i++;
  }
  let value = 0;
  while (i < line.length && line[i] >= "0" && line[i] <= "9") {
    value = value * 10 + (line.charCodeAt(i) - 48);
    if (value > 2147483648) break; // already past every 32-bit value: the reading is clamped
    i++;
  }
  const ans = Math.max(LOW, Math.min(HIGH, sign * value));
  out.push(ans === 0 ? "0" : String(ans));
}
process.stdout.write(out.join("\n") + "\n");
