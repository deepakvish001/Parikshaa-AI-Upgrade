The template is the same text in both languages. The differences are in the types and the library.

| topic | C++ | Java |
|---|---|---|
| array size | `(int)a.size() - 1`: `size()` is unsigned, so cast before − 1 | `a.length - 1` |
| empty array | the cast gives `hi = -1`, the loop never runs, -1 is returned | `hi = -1`, the same |
| overflow in `lo + hi` | undefined behaviour | wraps to a negative number |
| safe middle | `lo + (hi - lo) / 2` | the same, or `(lo + hi) >>> 1` |
| first value ≥ x | `lower_bound(...) - a.begin()` | write `lowerBound` yourself |
| first value > x | `upper_bound(...) - a.begin()` | write `upperBound` yourself |
| is x there? | `binary_search(...)` returns `bool` | `Arrays.binarySearch(a, x) >= 0` |
| missing x | bounds give the insertion point directly | −(insertion point) − 1, decode with `-r - 1` |
| lists | the same calls on `vector` | `Collections.binarySearch(list, x)`, same contract |
| big values | `long long` | `long`; `Arrays.binarySearch` has a `long[]` version |

**The unsigned trap in C++.** `a.size() - 1` on an empty vector is not −1. `size()` returns an unsigned number, so 0 − 1 wraps to about 1.8 · 10^19. Assigned to `int` that is implementation-defined, and used as `size_t` the loop reads far outside the array. Write `(int)a.size() - 1`, the cast first.

**Searching a part of an array.** C++ passes iterators, so `lower_bound(a.begin() + l, a.begin() + r, x)` searches indices l to r − 1, and the index is still `it - a.begin()`. Java has `Arrays.binarySearch(a, from, to, x)` for the same half-open part. The insertion point it encodes is an index into the whole array, not a distance from `from`.

**Comparators.** Both libraries assume the order you search with is the order the array is sorted by. If you sorted with `greater<int>()` in C++, pass `greater<int>()` to `lower_bound` as well. In Java, `Collections.binarySearch(list, x, Collections.reverseOrder())` does the same for a descending list. With our own template, you flip the comparisons by hand, as in the hands-on task.
