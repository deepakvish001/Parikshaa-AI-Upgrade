const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Bell k on the way down, the smaller bells, then bell k again on the way up.
function ring(k, line) {
  if (k === 1) {
    line.push(1);
    return;
  }
  line.push(k);
  ring(k - 1, line);
  line.push(k);
}

const t = Number(data[0]);
const out = [];
for (let i = 1; i <= t; i++) {
  const n = Number(data[i]);
  const line = [];
  ring(n, line);
  out.push(line.join(" "));
}
process.stdout.write(out.join("\n") + "\n");
