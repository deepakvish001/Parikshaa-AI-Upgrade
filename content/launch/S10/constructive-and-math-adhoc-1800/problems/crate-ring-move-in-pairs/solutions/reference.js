const d = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function fewestPairMoves(s, t) {
  const n = s.length;
  const prefix = new Int32Array(n);
  let surplus = 0;
  for (let i = 0; i < n; i++) {
    const have = (s[i] === "L") !== (i % 2 === 1);
    const want = (t[i] === "L") !== (i % 2 === 1);
    surplus += Number(have) - Number(want);
    prefix[i] = surplus;
  }
  if (surplus !== 0) return -1;
  const middle = Int32Array.from(prefix).sort()[n >> 1];
  let moves = 0;
  for (const x of prefix) moves += Math.abs(x - middle);
  return moves;
}

console.log(fewestPairMoves(d[1], d[2]));
