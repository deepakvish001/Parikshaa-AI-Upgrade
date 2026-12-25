const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// c[i] frames of colour i + 1. Return the colours in loop order, or [].
function hangFrames(c, k) {
  const m = c.length;
  const total = c.reduce((s, x) => s + x, 0);
  const changes = total - k;
  if (changes === 0) return m === 1 ? new Array(total).fill(1) : [];
  if (changes < Math.max(2, m)) return [];
  const half = Math.floor(changes / 2);
  if (c.reduce((s, x) => s + Math.min(x, half), 0) < changes) return [];
  const blocks = new Array(m).fill(1);
  let spare = changes - m;
  for (let i = 0; i < m; i++) {
    const extra = Math.min(spare, Math.min(c[i], half) - 1);
    blocks[i] += extra;
    spare -= extra;
  }
  const order = blocks.map((_, i) => i).sort((a, b) => blocks[b] - blocks[a]);
  const ring = new Array(changes).fill(0);
  let at = 0;
  for (const i of order)
    for (let t = 0; t < blocks[i]; t++) {
      ring[at] = i + 1;
      at += 2;
      if (at >= changes) at = 1;
    }
  const loop = [];
  const done = new Array(m).fill(false);
  for (const colour of ring) {
    let size = 1;
    if (!done[colour - 1]) {
      done[colour - 1] = true;
      size = c[colour - 1] - blocks[colour - 1] + 1;
    }
    for (let t = 0; t < size; t++) loop.push(colour);
  }
  return loop;
}

const m = data[0];
const loop = hangFrames(data.slice(2, 2 + m), data[1]);
console.log(loop.length ? loop.join(" ") : "-1");
