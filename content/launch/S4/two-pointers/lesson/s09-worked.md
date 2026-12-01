Worked examples 1 to 4 are in the earlier sections. The 5th one reads its tests from the input. A tiffin service packs 2 dishes per box, and a box must stay within `k` calories. The first line gives the number of tests. Each test gives `n` and `k`, then `n` numbers in **any order**.

The program sorts first. Then it answers 2 questions with opposite-end pointers.

**How many pairs have sum at most `k`?** If `a[l] + a[r] ≤ k`, then `a[l]` also fits with every value from `l + 1` to `r`, since those are not bigger than `a[r]`. That is `r - l` pairs at once. Add them and move `l`. If the sum is too big, `a[r]` fits with no one left, so move `r`.

**Which pair sum is closest to `k`?** Walk the same way and remember the best sum.

| test | numbers | k | pairs ≤ k | closest sum |
|---|---|---|---|---|
| 1 | 320 150 90 410 260 180 | 500 | 10 | 500 |
| 2 | 70 80 90 95 99 | 100 | 0 | 150 |
| 3 | 2000000000 1500000000 1499999999 7 | 3000000000 | 4 | 2999999999 |

In test 2 no pair fits, so the closest sum, 150, is over `k`. Test 3 has sums near 3.5 · 10^9, so it needs `long long` in C++ and `long` in Java.
