Sorting moves values, and it forgets where they were. That is fine when the answer is a value: the median, the closest gap, the number of repeats. It is wrong when the answer is about **positions**: "which runner won", "print the positions of the 3 lightest parcels", "the rank of each student, in input order".

The fix: before sorting, glue each value to its index.

- **C++:** `vector<pair<int,int>> p(n)` with `p[i] = {a[i], i}`, then `sort(p.begin(), p.end())`. Pairs compare by `first`, then by `second`, so equal values come out by the smaller index. After the sort, `p[k].second` tells you where the k-th smallest came from.
- **Java**, 3 common ways:
  - `int[][] p` with `p[i] = new int[]{a[i], i}`, sorted by `Arrays.sort(p, (x, y) -> x[0] != y[0] ? Integer.compare(x[0], y[0]) : Integer.compare(x[1], y[1]))`.
  - 1 `long` per item: `key[i] = (long) a[i] * n + i`. Then `Arrays.sort(key)` sorts by value and then by index, with the fast primitive sort. Read the value back as `key[k] / n` and the index as `key[k] % n`. This needs values that are 0 or more.
  - `Integer[] idx` sorted by `Arrays.sort(idx, (x, y) -> Integer.compare(a[x], a[y]))`. It is short, but the boxing makes it a few times slower than the other 2.

**Going back to input order.** Suppose you work out something for each sorted item, like its place. Write it into an array at index `p[k].second`. Then print that array from index 0, and you are back in input order.

**When sorting breaks the answer.** Ask: does the answer depend on the order of the input?

| question | sort? |
|---|---|
| the 2 closest values, the median, how many distinct | yes: the order does not matter |
| which runner was fastest, the positions of the k smallest | yes, with (value, index) pairs |
| the largest sum of a **contiguous** subarray | no: sorting destroys "contiguous" |
| the first value that repeats, reading left to right | no: "first" is about order; use a hash set |
| for each day, the next warmer day | no: "next" is about order |
| how many pairs i < j have a[i] > a[j] | no: after sorting the answer is always 0 |

Worked example 4, in the section after next, sorts (time, index) pairs for a marathon, in C++ and in Java.
