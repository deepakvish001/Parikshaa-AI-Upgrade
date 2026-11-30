**C++:**

- Sum with `accumulate(v.begin(), v.end(), 0LL)`. With `0` the total is an `int` and overflows past 2147483647.
- `lower_bound`, `upper_bound`, `min_element` and `max_element` return iterators. The index is `it - v.begin()`; check `it != v.end()` before `*it`.
- `unique` needs sorted input and returns the new end: `v.erase(unique(v.begin(), v.end()), v.end())`.
- `next_permutation` and `prev_permutation` work on any sortable range, a `string` included.

**Java:**

- `Arrays.binarySearch` gives any index among duplicates, and `-(insertion) - 1` when x is missing. For "first" or "count", write a lower bound.
- `Collections.max`, `min`, `frequency`, `reverse` and `swap` need a list of objects; for an `int[]` write a loop.
- No `next_permutation`, `unique` or `partial_sum`: each is about 10 lines or fewer.
- `IntStream.range(0, n)` is a clean loop over 0 to n − 1, but streams over `Integer` box every value, and `Arrays.stream(a).sum()` returns an `int`.

> **Note:** On Java 8 and 11, which many judges still run, a crafted test can push `Arrays.sort` on an `int[]` to O(n²). Shuffle first, or sort an `Integer[]`.
