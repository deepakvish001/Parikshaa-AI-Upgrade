const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// t[i] is the owner of the trunk under bed i (1..n), 0 if none. t[0] is not used.
function fewestCarries(n, t) {
  const seen = new Uint8Array(n + 1);
  let carries = 0;
  for (let bed = 1; bed <= n; bed++) {
    if (t[bed] !== 0 && t[bed] !== bed) carries++;
  }
  for (let bed = 1; bed <= n; bed++) {
    let at = bed;
    while (at !== 0 && !seen[at] && t[at] !== at) {
      seen[at] = 1;
      at = t[at];
      if (at === bed) carries++;
    }
  }
  return carries;
}

const n = data[0];
console.log(String(fewestCarries(n, [0, ...data.slice(1)])));
