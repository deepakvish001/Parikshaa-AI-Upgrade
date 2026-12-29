You are given daily balances `a[0]`, `a[1]`, ..., `a[n-1]`, which can be negative. Days `i < j` are a **double trouble** pair when

`a[i] > 2 · a[j]`

**Print the number of double trouble pairs.** Exactly twice (`a[i] = 2 · a[j]`) does not count. With losses, `-3 > 2 · (-2) = -4`, so `-3` and then `-2` **are** a pair.

There can be `10^5` days, so checking every pair is too slow. Write a recursive function `countPairs(a, tmp, lo, hi)` (in Python and C: `count_pairs`) that sorts `a[lo..hi]` with merge sort and returns the pairs inside it. For pairs across the two halves, use a **separate two-pointer pass before the merge**, because the merge's comparison `a[i] <= a[j]` is not the comparison of this question.

Balances go up to `2 · 10^9` in size, which fits in a 32-bit `int`, but `2 · a[j]` can reach `4 · 10^9`, which does not. Use 64-bit numbers for the balances and the count.
