Sinha ma'am runs a coaching centre in Kota. Every student writes many tests in a season, and the marks of all tests are added into one **season total**. She has the totals of `n` students, in no particular order.

For her reports she asks `q` questions. Each question gives a number `k` and asks: **what is the `k`-th smallest season total?** The 1st smallest is the lowest total, and the `n`-th smallest is the highest. Equal totals are counted one by one: in the totals `10 20 20 30`, the 2nd and the 3rd smallest are both 20.

**For each question, print the `k`-th smallest season total.**

Write a function `kthSmallest(a, k)` (in Python and C: `kth_smallest`; in C it also takes `n`) that returns the `k`-th smallest value of `a` with **quickselect**: pick a random pivot value, split the values into smaller, equal and bigger, and keep searching only in the part that holds the answer. The function may reorder `a`, so give each question its own copy.

Some lists are sorted, reversed, or have every total equal. Sorting the totals once and reading index `k - 1` is also correct; the editorial compares both ideas.
