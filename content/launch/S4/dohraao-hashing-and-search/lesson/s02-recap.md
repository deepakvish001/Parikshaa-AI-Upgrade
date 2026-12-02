Here are both modules on one page. Each line is one chapter: what the tool does and what it costs.

| Chapter | The tool in 1 line | Cost |
|---|---|---|
| Hashing patterns | count with a map; for a pair, look up the partner (`X - a`) among the values seen so far | O(n) average |
| Prefix sum with a hash map | a stretch `l..r` has sum T when `pre[r + 1] - T` was seen before; count or keep the first index | O(n) average |
| Hash set tricks | "have I seen it?" in O(1); for runs, start only where `x - 1` is missing | O(n) average |
| String interview patterns | a signature (sorted letters or 26 counts) groups anagrams; 2 pointers for mirrors | O(n · L) |
| Elementary sorts | bubble, selection and insertion: O(n²), useful to count swaps or shifts | O(n²) |
| Counting sort and sort thinking | small values: count them; otherwise sort first, then one scan finds pairs, gaps and groups | O(n + V) or O(n log n) |
| Binary search basics | sorted data: halve the range each step | O(log n) |
| Binary search boundaries | the first true or the last true, with an answer variable | O(log n) |
| Greedy basics | sort, then take the best choice now; prove it with an exchange | O(n log n) |
| Binary search on the answer | "the smallest x that works": a monotone check `ok(x)`, often a greedy | O(log(range) · check) |

Two ideas sit under all of them.

1. **Pay once, then answer fast.** A hash map is filled once and answers "how many x?" in O(1). A sort is paid once, O(n log n), and then every range question is 2 binary searches.
2. **Make the question yes or no.** Binary search needs a row of answers like F F F T T T. On an array the row is `t[i] >= x`. On the answer it is `ok(x)`.

Here is the one template. Every binary search in this revision, and in all 12 problems, uses it:

```cpp
// smallest i in [lo, hi] with ok(i) true, or none if ans stays at its start value
int ans = hi + 1;
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    if (ok(mid)) { ans = mid; hi = mid - 1; }   // mid works: keep it, try smaller
    else lo = mid + 1;                          // mid fails: the answer is bigger
}
```

```java
// smallest i in [lo, hi] with ok(i) true, or none if ans stays at its start value
int ans = hi + 1;
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    if (ok(mid)) { ans = mid; hi = mid - 1; }   // mid works: keep it, try smaller
    else lo = mid + 1;                          // mid fails: the answer is bigger
}
```

For the last true, swap the moves: on a true `mid`, write `ans = mid; lo = mid + 1`, and start with `ans = lo - 1`. Use `long long` or `long` when the range passes 2^31.
