const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function zMatch(p, t) {
  const s = p + "#" + t;
  const z = new Int32Array(s.length);
  let left = 0;
  let right = 0;
  for (let i = 1; i < s.length; i++) {
    let k = 0;
    if (i < right) k = Math.min(z[i - left], right - i);
    while (i + k < s.length && s[k] === s[i + k]) k++;
    if (i + k > right) {
      left = i;
      right = i + k;
    }
    z[i] = k;
  }
  return z.subarray(p.length + 1);
}

function countNoisy(t, p, G) {
  const n = t.length;
  const m = p.length;
  const flip = (s) => s.split("").reverse().join("");
  const head = zMatch(p, t).map((x) => Math.min(x, m - 1));
  const back = zMatch(flip(p), flip(t));
  const tail = new Int32Array(n + 1);
  for (let i = 0; i < n; i++) tail[n - i] = Math.min(back[i], m - 1);
  const tree = new Int32Array(m + 1);
  let total = 0;
  let inside = 0;
  for (let end = m + 1; end <= n; end++) {
    const fresh = head[end - m - 1];
    if (fresh > 0) {
      for (let i = fresh; i < m; i += i & -i) tree[i]++;
      inside++;
    }
    const old = end - m - G - 1;
    if (old >= 0 && head[old] > 0) {
      for (let i = head[old]; i < m; i += i & -i) tree[i]--;
      inside--;
    }
    if (tail[end] > 0) {
      let below = 0;
      for (let i = m - tail[end] - 1; i > 0; i &= i - 1) below += tree[i];
      total += inside - below;
    }
  }
  return total;
}

console.log(String(countNoisy(data[0], data[1], Number(data[2]))));
