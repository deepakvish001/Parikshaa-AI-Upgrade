const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Return the finished ring of n letters, or "" if no painting has turn score d.
function paintRing(n, d, ring) {
  const order = "RYG";
  const colour = new Int32Array(n);
  const fixedAt = [];
  for (let i = 0; i < n; i++) {
    colour[i] = order.indexOf(ring[i]);
    if (colour[i] >= 0) fixedAt.push(i);
  }
  if (fixedAt.length === 0) {
    colour[0] = 0;
    fixedAt.push(0);
  }
  const stretches = [];
  let total = 0;
  for (let k = 0; k < fixedAt.length; k++) {
    const start = fixedAt[k];
    const end = fixedAt[(k + 1) % fixedAt.length];
    const length = ((end - start - 1 + n) % n) + 1;
    let rest = (colour[end] - colour[start] + 3) % 3;
    if (rest % 2 !== length % 2) rest += 3;
    const low = -length + ((rest + length) % 6);
    if (low > length) return "";
    const high = length - ((((length - rest) % 6) + 6) % 6);
    stretches.push([start, length, low, high]);
    total += low;
  }
  let extra = d - total;
  if (extra < 0 || extra % 6 !== 0) return "";
  for (const [start, length, low, high] of stretches) {
    const add = Math.min(extra, high - low);
    extra -= add;
    const ups = (length + low + add) / 2;
    let now = colour[start];
    for (let step = 1; step < length; step++) {
      now = (now + (step <= ups ? 1 : 2)) % 3;
      colour[(start + step) % n] = now;
    }
  }
  if (extra) return "";
  return Array.from(colour, (c) => order[c]).join("");
}

console.log(paintRing(Number(data[0]), Number(data[1]), data[2]) || "-1");
