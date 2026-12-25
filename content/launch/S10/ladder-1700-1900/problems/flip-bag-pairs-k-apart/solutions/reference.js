const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function minCost(n, k, belt, c) {
  const seen = new Uint8Array(n);
  let total = 0;
  for (let start = 0; start < n; start++) {
    if (seen[start]) continue;
    let place = start;
    let press = 0;
    let on = 0;
    let off = 0;
    while (!seen[place]) {
      seen[place] = 1;
      if (belt[place] === "D") press ^= 1;
      if (press) on += c[place];
      else off += c[place];
      place = (place + k) % n;
    }
    if (press) return -1;
    total += Math.min(on, off);
  }
  return total;
}

console.log(String(minCost(Number(data[0]), Number(data[1]), data[2], data.slice(3).map(Number))));
