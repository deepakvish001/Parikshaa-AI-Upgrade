Take a sorted array `a` with n values and a value x to find. Pick the middle index `mid` and compare `a[mid]` with x. There are only 3 cases:

1. `a[mid] == x`: found it, stop.
2. `a[mid] < x`: every value at `mid` or to its left is at most `a[mid]`, so it is smaller than x. x can only be to the **right** of `mid`.
3. `a[mid] > x`: by the same reasoning, x can only be to the **left** of `mid`.

In cases 2 and 3 we throw away `mid` and 1 whole side. Sorting is what makes this safe: 1 comparison tells us about a whole half of the array, not only about 1 cell.

**How many looks?** Each look leaves at most half of the range. Start with n = 1000 candidates. After 1 look at most 500 are left, then 250, 125, 62, 31, 15, 7, 3, 1, and then 0. So 10 looks always settle it. In general the count is the number of times you can halve n before it reaches 0, which is floor(log2 n) + 1.

| candidates left | 1000 | 500 | 250 | 125 | 62 | 31 | 15 | 7 | 3 | 1 |
|---|---|---|---|---|---|---|---|---|---|---|
| after look | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 |

We call each look at `a[mid]` a **probe**. The search costs O(log n) probes, and each probe is O(1), so the time is O(log n) with O(1) extra memory.

**Where does the halving idea work?** Not only on arrays of numbers. It works on anything where a yes/no test about a position is "no, no, no, ..., yes, yes, yes": once it becomes yes, it stays yes. In a sorted array, "is `a[i] >= x`?" is exactly such a test. Later chapters use the same idea on a number instead of an index, for example "the smallest speed that finishes in time". For now we stay with sorted arrays.

**What halving cannot do.** It cannot find a value in an unsorted array, and it cannot answer "how many times does x appear?" with 1 probe. For counts you need 2 boundaries, which the library section shows.
