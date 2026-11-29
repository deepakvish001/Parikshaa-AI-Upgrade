const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Keep the first bulb of every run of one colour; every other bulb of the run is removed.
function makePretty(s) {
  let removed = 0;
  const kept = [];
  for (let i = 0; i < s.length; i++) {
    if (i > 0 && s[i] === s[i - 1]) {
      removed++;
    } else {
      kept.push(s[i]);
    }
  }
  return [removed, kept.join("")];
}

const t = Number(data[0]);
const out = [];
for (let k = 1; k <= t; k++) {
  const [removed, left] = makePretty(data[k]);
  out.push(removed + " " + left);
}
process.stdout.write(out.join("\n") + "\n");
