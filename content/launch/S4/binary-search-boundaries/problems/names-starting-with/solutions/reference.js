const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
let pos = 0;
const n = Number(data[pos++]), q = Number(data[pos++]);
// The diary names in dictionary order. Strings of lowercase letters compare in dictionary order with >=.
const a = data.slice(pos, pos + n);
pos += n;

// first true: the first index whose name is >= key (n if none)
function firstAtLeast(key) {
  let lo = 0, hi = n - 1, ans = n;
  while (lo <= hi) {
    const mid = lo + Math.floor((hi - lo) / 2);
    if (a[mid] >= key) {
      ans = mid;
      hi = mid - 1;
    } else {
      lo = mid + 1;
    }
  }
  return ans;
}

const out = [];
for (let k = 0; k < q; k++) {
  const p = data[pos++];
  // '{' is the character right after 'z', so every name starting with p is < p + '{'
  out.push(firstAtLeast(p + "{") - firstAtLeast(p));
}
process.stdout.write(out.join("\n") + "\n");
