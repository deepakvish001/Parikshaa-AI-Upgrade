const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((x) => x.length > 0);

function cartsLeft(carts) {
  // st holds the carts that are safe so far, in road order (west to east).
  const st = [];
  for (const v of carts) {
    let alive = true;
    while (alive && v < 0 && st.length > 0 && st[st.length - 1] > 0) {
      const top = st[st.length - 1];
      if (top < -v) {
        st.pop();
      } else if (top === -v) {
        st.pop();
        alive = false;
      } else {
        alive = false;
      }
    }
    if (alive) st.push(v);
  }
  return st;
}

const n = Number(data[0]);
const carts = [];
for (let i = 0; i < n; i++) carts.push(Number(data[1 + i]));
const left = cartsLeft(carts);
let out = String(left.length) + "\n";
if (left.length > 0) out += left.join(" ") + "\n";
process.stdout.write(out);
