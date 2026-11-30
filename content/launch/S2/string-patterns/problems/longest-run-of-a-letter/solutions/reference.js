const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((x) => x !== "");

// i is where the current run starts; j moves while w[j] is the same letter.
// When j stops, the run is w[i..j-1] with length j - i, and the next run starts at j.
// Every run, the last one too, is measured inside the loop. Strict > keeps the first run on a tie.
function longestRun(w) {
  const n = w.length;
  let bestCh = w[0];
  let bestLen = 0;
  let i = 0;
  while (i < n) {
    let j = i;
    while (j < n && w[j] === w[i]) j++;
    const length = j - i;
    if (length > bestLen) {
      bestLen = length;
      bestCh = w[i];
    }
    i = j;
  }
  return bestCh + " " + bestLen;
}

const t = Number(data[0]);
const out = [];
for (let k = 0; k < t; k++) out.push(longestRun(data[1 + k]));
process.stdout.write(out.join("\n") + "\n");
