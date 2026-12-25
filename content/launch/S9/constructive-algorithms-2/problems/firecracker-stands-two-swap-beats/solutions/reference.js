const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// p[i] is the rocket on stand i (1-based). Return the beats, each an array of [i, j].
function swapBeats(n, p) {
  const seen = new Uint8Array(n + 1);
  const first = [];
  const second = [];
  for (let start = 1; start <= n; start++) {
    const loop = [];
    for (let at = start; !seen[at]; at = p[at]) {
      seen[at] = 1;
      loop.push(at);
    }
    const len = loop.length;
    for (let j = 1; j < (len + 1) >> 1; j++) first.push([loop[j], loop[len - j]]);
    for (let j = 0; j < len; j++) {
      const other = (((1 - j) % len) + len) % len;
      if (j < other) second.push([loop[j], loop[other]]);
    }
  }
  return [first, second].filter((beat) => beat.length > 0);
}

const n = data[0];
const beats = swapBeats(n, [0, ...data.slice(1)]);
const out = [beats.length];
for (const beat of beats) out.push(beat.length, ...beat.map((pr) => pr.join(" ")));
console.log(out.join("\n"));
