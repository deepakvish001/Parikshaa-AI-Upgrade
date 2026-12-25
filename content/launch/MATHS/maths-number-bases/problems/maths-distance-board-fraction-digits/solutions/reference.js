const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const DIGITS = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ";

// p/q in base b, exactly k digits after the point, cut off and not rounded.
function boardText(p, q, b, k) {
  let r = p % q;
  let whole = (p - r) / q;
  let head = DIGITS[whole % b];
  while (whole >= b) {
    whole = Math.floor(whole / b);
    head = DIGITS[whole % b] + head;
  }
  const tail = [];
  for (let i = 0; i < k; i++) {
    r *= b;
    const next = r % q;
    tail.push(DIGITS[(r - next) / q]);
    r = next;
  }
  return head + "." + tail.join("");
}

console.log(boardText(data[0], data[1], data[2], data[3]));
