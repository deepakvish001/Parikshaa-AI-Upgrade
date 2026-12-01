const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Coaches 1..n arrive in order. 'I' moves the next arriving coach into the siding (a stack);
// 'O' moves the coach at the open end out to the departure line.
// p is the order the coaches must leave in. Returns the moves, or "NO" if it is impossible.
function sidingMoves(n, p) {
  const st = []; // coaches in the siding; st[st.length - 1] is at the open end
  const moves = [];
  let j = 0; // p[j] is the next coach that must leave
  for (let i = 1; i <= n; i++) {
    st.push(i);
    moves.push("I");
    while (st.length > 0 && st[st.length - 1] === p[j]) {
      st.pop();
      moves.push("O");
      j++;
    }
  }
  if (st.length > 0) return "NO";
  return moves.join("");
}

const t = Number(data[0]);
let pos = 1;
const out = [];
for (let q = 0; q < t; q++) {
  const n = Number(data[pos]);
  const p = data.slice(pos + 1, pos + 1 + n).map(Number);
  pos += 1 + n;
  out.push(sidingMoves(n, p));
}
process.stdout.write(out.join("\n") + "\n");
