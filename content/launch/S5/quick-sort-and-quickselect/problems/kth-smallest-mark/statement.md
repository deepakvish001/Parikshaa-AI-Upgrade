You are given the season totals of `n` students, in no order, and `q` numbers `k`. **For each, print the `k`-th smallest total.** The 1st is the lowest and the `n`-th the highest. Equal totals count one by one: in `10 20 20 30`, the 2nd and 3rd are both 20.

Write `kthSmallest(a, k)` (in Python and C: `kth_smallest`; in C it also takes `n`) using **quickselect**: pick a random pivot value, split into smaller, equal and bigger, and search only the part that holds the answer. It may reorder `a`, so give each question its own copy.

Some lists are sorted, reversed, or all equal. Sorting once and reading index `k - 1` is also correct; the editorial compares both.
