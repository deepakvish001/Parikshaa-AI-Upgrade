const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function wantedStretches(s, x, y, z) {
  const w = [x, y, z];
  let r = 0;
  while (w[r] === 0) r++;
  const [g, h] = [0, 1, 2].filter((i) => i !== r);
  const count = [0, 0, 0];
  const seen = new Map([["0,0", 1]]);
  let total = 0;
  for (const letter of s) {
    count["OAB".indexOf(letter)]++;
    const key = `${count[g] * w[r] - count[r] * w[g]},${count[h] * w[r] - count[r] * w[h]}`;
    const times = seen.get(key) || 0;
    total += times;
    seen.set(key, times + 1);
  }
  return total;
}

console.log(String(wantedStretches(data[4], Number(data[1]), Number(data[2]), Number(data[3]))));
