const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Return [number of mirror pieces as a BigInt, length of the longest one].
function bannerMirrors(letters, lengths) {
  const m = letters.length;
  const pre = new Array(m + 1).fill(0);
  for (let i = 0; i < m; i++) pre[i + 1] = pre[i] + lengths[i];
  const d = new Int32Array(m);
  let left = 0, right = 0, longest = 0;
  let total = 0n;
  for (let i = 0; i < m; i++) {
    let r = i < right ? Math.min(d[left + right - i], right - i) : 0;
    while (i - r - 1 >= 0 && i + r + 1 < m && letters[i - r - 1] === letters[i + r + 1]
           && lengths[i - r - 1] === lengths[i + r + 1]) r++;
    d[i] = r;
    if (i + r > right) { left = i - r; right = i + r; }
    let extra = pre[i + r + 1] - pre[i + 1];
    const a = i - r - 1, b = i + r + 1;
    if (a >= 0 && b < m && letters[a] === letters[b]) extra += Math.min(lengths[a], lengths[b]);
    const x = BigInt(lengths[i]);
    total += (x * (x + 1n)) / 2n + BigInt(extra);
    longest = Math.max(longest, lengths[i] + 2 * extra);
  }
  return [total, longest];
}

const letters = [], lengths = [];
for (let i = 1; i + 1 < data.length; i += 2) {
  letters.push(data[i]);
  lengths.push(Number(data[i + 1]));
}
console.log(bannerMirrors(letters, lengths).map(String).join(" "));
