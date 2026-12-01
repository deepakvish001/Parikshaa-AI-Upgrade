For the village fair, the boys of the scout troop stretch ropes across a small river. On the left bank there are `n` poles in a line, numbered `1` to `n` from upstream to downstream; on the right bank there are `n` poles numbered the same way. Rope `i` is tied to left pole `i` and to right pole `p[i]`. Every right pole has exactly one rope, so `p` is a permutation of `1..n`.

Two ropes `i < j` **cross** exactly when `p[i] > p[j]`: rope `i` starts upstream of rope `j` but ends downstream of it. So the number of crossing pairs is the number of **inversions** of `p`.

Then the troop leader, Irfan, gives `q` orders. Each order is "**swap the right ends of ropes `x` and `y`**": rope `x` moves to right pole `p[y]` and rope `y` to right pole `p[x]`. The swaps stay; each order works on the ropes as the earlier orders left them. `x` can be equal to `y` (nothing changes) and `x` can be bigger than `y`.

**Print the number of crossing pairs before any order, and then after each order.**

Write three functions:

- `sortCount(a, lo, hi)` (in Python `sort_count(a, tmp, lo, hi)`, in C `sort_count`): merge sort `a[lo..hi]` and return its inversions;
- `countCrossings(p)` (in Python and C: `count_crossings`): the first count, using `sortCount` on a copy of `p`;
- `swapDelta(p, x, y)` (in Python and C: `swap_delta`): how much the count changes when the ends of ropes `x` and `y` are swapped, **without** counting everything again. Only the pair `(x, y)` itself and the ropes between `x` and `y` can change; look only at them, so one order costs `O(|x − y|)`.

The count can reach `4999950000`, past `2147483647`: use 64-bit numbers (`long long` in C++ and C, `long` in Java).
