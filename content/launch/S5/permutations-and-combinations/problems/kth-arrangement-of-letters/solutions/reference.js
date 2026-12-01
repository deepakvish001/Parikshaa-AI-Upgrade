const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((x) => x.length > 0);

// k can be up to 20! (about 2.4e18), more than 2^53, so it is a BigInt.
const fact = [1n];
for (let i = 1; i <= 20; i++) fact.push(fact[i - 1] * BigInt(i));

// pool is a sorted array of different letters, 1 <= k <= pool.length!.
// Returns the k-th arrangement (1-based) of these letters in dictionary order.
function kthArrangement(pool, k) {
  const m = pool.length;
  if (m === 0) return "";
  const block = fact[m - 1];
  const idx = Number((k - 1n) / block);
  const first = pool[idx];
  const rest = pool.slice(0, idx).concat(pool.slice(idx + 1));
  return first + kthArrangement(rest, k - BigInt(idx) * block);
}

const t = Number(data[0]);
const out = [];
for (let q = 0; q < t; q++) {
  const s = data[1 + 2 * q].split("").sort();
  const k = BigInt(data[2 + 2 * q]);
  out.push(kthArrangement(s, k));
}
process.stdout.write(out.join("\n") + "\n");
