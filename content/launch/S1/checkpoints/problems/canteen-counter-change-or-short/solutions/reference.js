const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const t = data[0];
for (let i = 0; i < t; i++) {
  const b = data[2 * i + 1];
  const m = data[2 * i + 2];
  if (m > b) console.log("CHANGE " + (m - b));
  else if (m < b) console.log("SHORT " + (b - m));
  else console.log("EXACT");
}
