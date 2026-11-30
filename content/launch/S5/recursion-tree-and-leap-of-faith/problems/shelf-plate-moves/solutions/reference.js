const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

function movePlates(n, src, dst, via, moves) {
  // Base case: a single plate goes straight from src to dst.
  if (n === 1) {
    moves.push("plate 1: " + src + " -> " + dst);
    return 1;
  }
  // Leap of faith: movePlates(n - 1, ...) moves the n - 1 smaller plates correctly.
  const first = movePlates(n - 1, src, via, dst, moves);
  moves.push("plate " + n + ": " + src + " -> " + dst);
  const second = movePlates(n - 1, via, dst, src, moves);
  return first + 1 + second;
}

const t = Number(data[0]);
const out = [];
for (let q = 0; q < t; q++) {
  const n = Number(data[1 + 3 * q]);
  const src = data[2 + 3 * q];
  const dst = data[3 + 3 * q];
  const via = "ABC".replace(src, "").replace(dst, "");
  const moves = [];
  const count = movePlates(n, src, dst, via, moves);
  out.push(String(count));
  for (const m of moves) out.push(m);
}
process.stdout.write(out.join("\n") + "\n");
