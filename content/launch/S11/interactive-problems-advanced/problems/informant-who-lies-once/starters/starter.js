const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const LIMITQ = 26;
let codeX = 0;
let lieAt = 0;
let used = 0;
let truthParts = [];

function keepParts(parts, m, yes) {
  const out = [];
  for (const [l, r, lies] of parts) {
    if (l <= m) {
      const c = lies + (yes ? 0 : 1);
      if (c <= 1) out.push([l, Math.min(r, m), c]);
    }
    if (r > m) {
      const c = lies + (yes ? 1 : 0);
      if (c <= 1) out.push([Math.max(l, m + 1), r, c]);
    }
  }
  return out;
}

const weightOf = (parts, rem) => parts.reduce((s, [l, r, c]) => s + (r - l + 1) * (c ? 1 : rem), 0);

function ask(m) {
  if (used >= LIMITQ) {
    console.log("Too many questions");
    process.exit(0);
  }
  used++;
  let answer;
  if (codeX) {
    answer = codeX <= m !== (used === lieAt);
  } else {
    const rem = Math.max(LIMITQ - used + 1, 1);
    const wa = weightOf(keepParts(truthParts, m, true), rem);
    const wb = weightOf(keepParts(truthParts, m, false), rem);
    answer = wa > wb || (wa === wb && lieAt === 1);
  }
  truthParts = keepParts(truthParts, m, answer);
  return answer;
}

function findCode(n) {
  // TODO: your code here
  return 1;
}

for (let i = 0; i < data[0]; i++) {
  const n = data[1 + 3 * i];
  codeX = data[2 + 3 * i];
  lieAt = data[3 + 3 * i];
  used = 0;
  truthParts = [[1, n, 0]];
  const found = findCode(n);
  if (codeX) console.log(found);
  else {
    const p = truthParts;
    console.log(p.length === 1 && p[0][0] === found && p[0][1] === found ? "sure" : "not sure");
  }
}
