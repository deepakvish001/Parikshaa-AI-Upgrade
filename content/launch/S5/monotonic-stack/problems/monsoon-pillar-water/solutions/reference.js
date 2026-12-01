const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Total units of water on top of the pillars. The stack holds possible left walls (heights
// never go up from bottom to top); a taller pillar i fills one flat layer above each popped
// floor, between the new top and i. The total stays below 2^53, so a Number is exact.
function trappedWater(h) {
  let water = 0;
  const st = new Int32Array(h.length);
  let top = -1;
  for (let i = 0; i < h.length; i++) {
    while (top >= 0 && h[st[top]] < h[i]) {
      const bottom = st[top--];
      if (top < 0) break; // no left wall: the water runs off
      const left = st[top];
      const width = i - left - 1;
      const depth = Math.min(h[left], h[i]) - h[bottom];
      water += width * depth;
    }
    st[++top] = i;
  }
  return water;
}

let pos = 0;
const t = Number(data[pos++]);
const out = [];
for (let q = 0; q < t; q++) {
  const n = Number(data[pos++]);
  const h = new Array(n);
  for (let i = 0; i < n; i++) h[i] = Number(data[pos++]);
  out.push(String(trappedWater(h)));
}
process.stdout.write(out.join("\n") + "\n");
