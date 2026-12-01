Meena runs the accounts of the Shree Ganesh mithai shop. Every day of the festival season she writes the day's **balance**: the money left after paying the halwais and the suppliers. A balance can be positive (a profit) or negative (a loss).

Her uncle only worries about big drops. He calls two days `i < j` a **double trouble** pair when the earlier balance is more than twice the later one:

`a[i] > 2 · a[j]`

Exactly twice does not count: `a[i] = 2 · a[j]` is not a pair. Careful with losses: `-3 > 2 · (-2) = -4`, so the days `-3` and then `-2` **are** a pair, even though `-3` is smaller than `-2`.

**Print the number of double trouble pairs.**

A season can have `10^5` days, so checking every pair is too slow. Write a recursive function `countPairs(a, tmp, lo, hi)` (in Python and C: `count_pairs`) that sorts `a[lo..hi]` with merge sort and returns the pairs inside it. For the pairs across the two halves, use a **separate two-pointer pass before the merge**, because the merge's own comparison `a[i] <= a[j]` is not the comparison of this question.

Balances go up to `2 · 10^9` in size, which fits in a 32-bit `int`, but `2 · a[j]` can reach `4 · 10^9`, which does not. Use 64-bit numbers for the balances and for the count.
