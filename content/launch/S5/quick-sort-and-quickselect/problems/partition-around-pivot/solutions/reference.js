const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0).map(Number);

// Split a around the value x: first every card < x, then every card == x, then every card > x.
// Inside each group the cards keep the order they had in a (a stable split), so we use three new arrays.
function stableThreeWay(a, x, cnt) {
  const less = [], equal = [], greater = [];
  for (let i = 0; i < a.length; i++) {
    const v = a[i];
    if (v < x) less.push(v);
    else if (v === x) equal.push(v);
    else greater.push(v);
  }
  // The three group sizes; the equal group can be empty when x is not in a.
  cnt[0] = less.length;
  cnt[1] = equal.length;
  cnt[2] = greater.length;
  return less.concat(equal, greater);
}

const n = data[0], x = data[1];
const a = data.slice(2, 2 + n);
const cnt = [0, 0, 0];
const res = stableThreeWay(a, x, cnt);
process.stdout.write(res.join(" ") + "\n" + cnt.join(" ") + "\n");
