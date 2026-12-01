const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Keep the index of the best record. Strict > keeps the first one on a tie.
function topperIndex(cls) {
  let best = 0;
  for (let i = 1; i < cls.length; i++) {
    if (cls[i].marks > cls[best].marks) best = i;
  }
  return best;
}

const n = Number(data[0]);
const cls = [];
for (let i = 0; i < n; i++) cls.push({ name: data[1 + 2 * i], marks: Number(data[2 + 2 * i]) });
const b = topperIndex(cls);
process.stdout.write(cls[b].name + " " + cls[b].marks + "\n");
