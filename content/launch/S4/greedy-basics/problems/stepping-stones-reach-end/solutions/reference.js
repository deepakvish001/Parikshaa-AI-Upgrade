const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);
const n = Number(data[0]);
// Stone i (1-based) is data[i]. reach = the farthest stone we know we can stand on.
let reach = 1;
for (let i = 1; i <= reach && reach < n; i++) {
  const far = i + Number(data[i]);
  if (far > reach) reach = far;
}
process.stdout.write((reach >= n ? "YES" : String(reach)) + "\n");
