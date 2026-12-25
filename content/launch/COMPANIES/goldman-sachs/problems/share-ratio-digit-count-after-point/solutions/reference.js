function countDigit(p, q, d, k) {
  // k is a BigInt; return a BigInt
  const first = new Int32Array(q).fill(-1);
  const pre = [0];
  let r = p % q;
  let i = 0;
  const limit = k > 1000000n ? 1000000 : Number(k);
  while (i < limit && first[r] < 0) {
    first[r] = i;
    const digit = Math.floor((r * 10) / q);
    pre.push(pre[i] + (digit === d ? 1 : 0));
    r = (r * 10) % q;
    i++;
  }
  if (BigInt(i) === k) return BigInt(pre[i]);
  const start = first[r];
  const length = BigInt(i - start);
  const full = (k - BigInt(start)) / length;
  const rest = Number((k - BigInt(start)) % length);
  return full * BigInt(pre[i] - pre[start]) + BigInt(pre[start + rest]);
}

const words = require("fs").readFileSync(0, "utf8").trim().split(/\s+/);
console.log(String(countDigit(Number(words[0]), Number(words[1]), Number(words[2]), BigInt(words[3]))));
