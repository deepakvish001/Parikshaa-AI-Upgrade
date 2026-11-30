// Areas reach 10^18, far past 2^53, so a Number cannot hold them exactly: everything that is an
// area or a total is a BigInt. BigInt64Array.sort() sorts numerically.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
let p = 0;
const n = Number(data[p++]), q = Number(data[p++]);
const pre = new BigInt64Array(n + 1);
const areas = new BigInt64Array(n);
for (let i = 1; i <= n; i++) {
  const w = BigInt(data[p++]), h = BigInt(data[p++]);
  areas[i - 1] = w * h;
  pre[i] = pre[i - 1] + areas[i - 1];
}
areas.sort();

function lowerBound(key) {
  let lo = 0, hi = n;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (areas[mid] < key) lo = mid + 1;
    else hi = mid;
  }
  return lo;
}

const out = [];
for (let k = 0; k < q; k++) {
  const type = data[p++];
  if (type === "1") {
    const l = Number(data[p++]), r = Number(data[p++]);
    out.push(String(pre[r] - pre[l - 1]));
  } else {
    const A = BigInt(data[p++]);
    out.push(String(n - lowerBound(A)));
  }
}
process.stdout.write(out.join("\n") + "\n");
