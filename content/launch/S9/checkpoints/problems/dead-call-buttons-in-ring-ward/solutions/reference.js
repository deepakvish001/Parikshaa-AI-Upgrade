const [n, low, s, length] = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

let bits = 0;
while (2 ** bits < low) bits++;
const limit = Math.ceil(n / low) + 2 * bits;
let used = 0;

function ask(bed) {
  if (++used > limit) {
    console.log("Too many questions");
    process.exit(0);
  }
  return (((bed - s) % n) + n) % n < length;
}

// low is the number L. ask(i) is true if the button of bed i is dead. Return [first, last].
function findDead(n, low, ask) {
  const spots = [], seen = [];
  for (let bed = 1; bed <= n; bed += low) {
    spots.push(bed);
    seen.push(ask(bed));
  }
  let first = 0, last = 0;
  const count = spots.length;
  for (let j = 0; j < count; j++) {
    const p = (j + count - 1) % count;
    if (seen[j] === seen[p]) continue;
    const before = spots[p];
    let lo = 0, hi = (((spots[j] - before) % n) + n) % n;
    while (hi - lo > 1) {
      const mid = Math.floor((lo + hi) / 2);
      if (ask(((before - 1 + mid) % n) + 1) === seen[p]) lo = mid;
      else hi = mid;
    }
    if (seen[j]) first = ((before - 1 + hi) % n) + 1;
    else last = ((before - 1 + lo) % n) + 1;
  }
  return [first, last];
}

console.log(findDead(n, low, ask).join(" "));
