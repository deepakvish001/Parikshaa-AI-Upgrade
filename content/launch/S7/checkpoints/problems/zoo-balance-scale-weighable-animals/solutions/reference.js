const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function countWeighable(w) {
  const total = w.reduce((a, b) => a + b, 0);
  let reach = new Uint8Array(total + 1);
  reach[0] = 1;
  let top = 0;
  for (const block of w) {
    const later = reach.slice();
    for (let d = 0; d <= top; d++)
      if (reach[d]) {
        later[d + block] = 1;
        later[Math.abs(d - block)] = 1;
      }
    top += block;
    reach = later;
  }
  let found = 0;
  for (let d = 1; d <= total; d++) found += reach[d];
  return found;
}

console.log(countWeighable(data.slice(1)));
