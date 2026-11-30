const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0).map(Number);

// a is sorted. Adds to out every distinct way to finish cur with items from
// a[start..] whose prices add up to exactly left, in dictionary order.
function buildBundles(a, start, left, cur, out) {
  if (left === 0) {
    out.push(cur.join(" "));
    return;
  }
  for (let i = start; i < a.length; i++) {
    if (i > start && a[i] === a[i - 1]) continue; // same price at this level: same bundles
    if (a[i] > left) break; // sorted: every later price is too big too
    cur.push(a[i]);
    buildBundles(a, i + 1, left - a[i], cur, out);
    cur.pop();
  }
}

const n = data[0];
const k = data[1];
const a = data.slice(2, 2 + n).sort((x, y) => x - y);
const out = [];
buildBundles(a, 0, k, [], out);
out.push(String(out.length));
process.stdout.write(out.join("\n") + "\n");
