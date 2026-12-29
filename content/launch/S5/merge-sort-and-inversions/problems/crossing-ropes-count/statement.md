`n` ropes join left poles `1..n` to right poles `1..n`: rope `i` goes from left pole `i` to right pole `p[i]`, and `p` is a permutation of `1..n`. Ropes `i < j` **cross** exactly when `p[i] > p[j]`, so the crossing pairs are the **inversions** of `p`.

Then come `q` orders, "**swap the right ends of ropes `x` and `y`**": rope `x` moves to pole `p[y]` and rope `y` to `p[x]`. Swaps stay. `x` can equal `y` (nothing changes) or be bigger than `y`.

**Print the number of crossing pairs before any order, and then after each order.**

Write three functions:

- `sortCount(a, lo, hi)` (in Python `sort_count(a, tmp, lo, hi)`, in C `sort_count`): merge sort `a[lo..hi]` and return its inversions;
- `countCrossings(p)` (in Python and C: `count_crossings`): the first count, using `sortCount` on a copy of `p`;
- `swapDelta(p, x, y)` (in Python and C: `swap_delta`): how much the count changes when ropes `x` and `y` swap ends, **without** counting everything again. Only the pair `(x, y)` and the ropes between `x` and `y` can change, so one order costs `O(|x − y|)`.

The count can reach `4999950000`, past `2147483647`: use 64-bit numbers (`long long` in C++ and C, `long` in Java).
