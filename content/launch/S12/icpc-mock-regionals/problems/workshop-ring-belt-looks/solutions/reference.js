const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// commands holds [kind, x, y]. Return [looks, finalBelt].
function runBelt(belt, commands) {
  const n = belt.length;
  let start = 0;
  let step = 1;
  const at = (s) => (((start + step * s) % n) + n) % n;
  const seen = [];
  for (const [kind, x, y] of commands) {
    if (kind === 1) {
      start = at(-x);
    } else if (kind === 2) {
      start = at(n - 1);
      step = -step;
    } else if (kind === 3) {
      const i = at(x - 1);
      const j = at(y - 1);
      [belt[i], belt[j]] = [belt[j], belt[i]];
    } else {
      seen.push(belt[at(x - 1)]);
    }
  }
  return [seen, belt.map((_, s) => belt[at(s)])];
}

let p = 0;
const n = data[p++];
const q = data[p++];
const belt = data.slice(p, p + n);
p += n;
const commands = [];
for (let t = 0; t < q; t++) {
  const kind = data[p++];
  const x = kind !== 2 ? data[p++] : 0;
  const y = kind === 3 ? data[p++] : 0;
  commands.push([kind, x, y]);
}
const [seen, result] = runBelt(belt, commands);
console.log([...seen, result.join(" ")].join("\n"));
