const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return true if some packets weigh exactly t.
function canSow(n, t, w) {
  const can = new Uint8Array(t + 1);
  can[0] = 1;
  for (const x of w) {
    for (let s = t; s >= x; s--) {
      if (can[s - x]) can[s] = 1;
    }
  }
  return can[t] === 1;
}

console.log(canSow(data[0], data[1], data.slice(2)) ? "yes" : "no");
