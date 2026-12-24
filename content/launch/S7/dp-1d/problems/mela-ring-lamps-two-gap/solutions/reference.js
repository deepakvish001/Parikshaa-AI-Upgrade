const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// The best total on the straight stretch joy[left..right], both ends included.
function lineBest(joy, left, right) {
  let three = 0, two = 0, one = 0;
  for (let i = left; i <= right; i++) {
    const now = Math.max(one, three + joy[i]);
    three = two;
    two = one;
    one = now;
  }
  return one;
}

function mostJoy(joy) {
  const n = joy.length;
  let best = lineBest(joy, 2, n - 1);
  best = Math.max(best, joy[0] + lineBest(joy, 3, n - 3));
  if (n > 1) best = Math.max(best, joy[1] + lineBest(joy, 4, n - 2));
  return best;
}

console.log(mostJoy(data.slice(1)));
