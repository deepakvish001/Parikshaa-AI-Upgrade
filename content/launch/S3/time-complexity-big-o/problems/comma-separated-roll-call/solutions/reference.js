// Collect the pieces in an array and join them once: join puts ", " only between pieces.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
const parts = new Array(n);
for (let i = 1; i <= n; i++) parts[i - 1] = String(i);
process.stdout.write(parts.join(", ") + "\n");
