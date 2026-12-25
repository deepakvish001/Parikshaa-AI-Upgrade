const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return [number of changes of the top spot, final top song].
function topChanges(n, song) {
  const plays = new Map();
  let top = song[0];
  let changes = 0;
  for (let i = 0; i < n; i++) {
    const s = song[i];
    plays.set(s, (plays.get(s) || 0) + 1);
    if (plays.get(s) > plays.get(top)) {
      top = s;
      changes++;
    }
  }
  return [changes, top];
}

const n = data[0];
console.log(topChanges(n, data.slice(1, 1 + n)).join(" "));
