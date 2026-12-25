`n` crates wait at the foot of the ropeway to Sarkot. Crate `i` weighs `w[i]` grams and earns a fare of `f[i]` paise. One trip carries any set of these crates, even none or all.

The operator sends a set only if **both** rules hold:

- its total weight is **at most** `limit`;
- its total fare is **at least** `target`.

**Count the sets of crates that the operator will send.** Two sets are different if some crate is in one and not in the other, even when the crates weigh and earn the same.

Write the function `countLoads(n, w, f, limit, target)` (in Python and C: `count_loads`).
