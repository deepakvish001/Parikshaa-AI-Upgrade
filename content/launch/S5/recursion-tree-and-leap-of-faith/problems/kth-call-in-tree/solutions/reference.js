const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

const MAX_N = 85;

// treeSize[m] = how many calls walk(m) makes, itself included.
// treeSize[85] is about 8.4 * 10^17, past 2^53, so a Number is not exact: use BigInt.
const treeSize = [1n, 1n];
for (let m = 2; m <= MAX_N; m++) treeSize.push(1n + treeSize[m - 1] + treeSize[m - 2]);

function kthCall(n, k) {
  // Call number 1 of walk(n) is walk(n) itself.
  if (k === 1n) return n;
  // Skip the root. Now k - 1 counts calls inside the two children.
  const left = treeSize[n - 1];
  if (k - 1n <= left) return kthCall(n - 1, k - 1n);
  // The whole left subtree comes first; count past it into walk(n - 2).
  return kthCall(n - 2, k - 1n - left);
}

const t = Number(data[0]);
const out = [];
for (let q = 0; q < t; q++) {
  const n = Number(data[1 + 2 * q]);
  const k = BigInt(data[2 + 2 * q]);
  out.push(String(kthCall(n, k)));
}
process.stdout.write(out.join("\n") + "\n");
