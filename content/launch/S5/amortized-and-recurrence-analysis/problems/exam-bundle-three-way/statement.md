For each `n`, compute the total work when a bundle of size `n` is split into three smaller bundles again and again.

```text
work(0) = 0
work(n) = n + work(⌊n / 2⌋) + work(⌊n / 3⌋) + work(⌊n / 6⌋)     for n ≥ 1
```

`⌊ ⌋` rounds down. A bundle of `n` sheets costs **`n` minutes** and is split into bundles of `⌊n / 2⌋`, `⌊n / 3⌋` and `⌊n / 6⌋` sheets. If `n` is not a multiple of 6, a few sheets are left over, and they take no extra time. A bundle of `0` sheets costs nothing and is not split.

For example, `work(1) = 1`, `work(2) = 2 + work(1) = 3`, `work(3) = 3 + work(1) + work(1) = 5`, and `work(6) = 6 + work(3) + work(2) + work(1) = 6 + 5 + 3 + 1 = 15`.

You get `t` sizes. **For each `n`, print `work(n)`.**

Write a recursive function `work(n)` (in every language, including Python and C: `work`).

`n` can be up to `10^15`, and the tree then has about `3 · 10^15` nodes, too many to visit one by one. Very many of them have the **same size**, which always gives the same answer: remember each answer the first time you compute it. Answers can reach about `3.4 · 10^16`, so use 64-bit integers (`BigInt` for the answers in JavaScript). The recursion is at most about 50 calls deep.
