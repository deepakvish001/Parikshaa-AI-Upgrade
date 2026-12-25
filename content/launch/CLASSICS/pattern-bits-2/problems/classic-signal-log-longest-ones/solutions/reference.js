const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function longestRun(n) {
  let clean = 0;
  let changed = 0;
  let best = 0;
  for (let place = 0; place < 32; place++) {
    if ((n >>> place) & 1) {
      clean++;
      changed++;
    } else {
      changed = clean + 1;
      clean = 0;
    }
    if (changed > best) best = changed;
  }
  return best;
}

console.log(data.slice(1).map(longestRun).join(" "));
