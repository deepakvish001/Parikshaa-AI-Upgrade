Count the sets of crates that are light enough and pay enough.

- There are `n` crates. Crate `i` weighs `w[i]` grams and earns a fare of `f[i]` paise.
- A trip carries any set of them, even none or all.
- A set is sent only if its total weight is **at most** `limit` and its total fare is **at least** `target`.

**Count the sets that are sent.** Two sets differ if some crate is in one and not the other, even if crates weigh and earn the same.

Write the function `countLoads(n, w, f, limit, target)` (in Python and C: `count_loads`).
