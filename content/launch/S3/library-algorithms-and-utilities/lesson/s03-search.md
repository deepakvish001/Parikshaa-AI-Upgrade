On a sorted range, 4 C++ functions answer "where is x?". Each halves the range again and again, so each costs O(log n):

| Function | Returns | For [2 4 4 4 7 9] and x = 4 |
|---|---|---|
| `lower_bound(b, e, x)` | iterator to the first element ≥ x | index 1 |
| `upper_bound(b, e, x)` | iterator to the first element > x | index 4 |
| `binary_search(b, e, x)` | `bool`: is x there? | true |
| `equal_range(b, e, x)` | the pair (lower, upper) | [1, 4) |

The index of the first x is `lower_bound(...) - v.begin()`. The **count of x** is upper − lower: 4 − 1 = 3. A missing x gives 2 equal bounds, at the spot where x would go, so the count is 0. If x is above everything, both return `end`, index n: check `it != v.end()` before `*it`.

Java's `Arrays.binarySearch(a, x)` and `Collections.binarySearch(list, x)` return 1 `int`, with 2 surprises:

- Among duplicates you get **some** index of x. On [2 4 4 4 7 9] it returns 2, not the first 4.
- A missing x gives −(insertion point) − 1, because −0 would look like the real index 0. Decode r with `-r - 1`: for x = 5, −5 means insertion point 4.

So for the first x, or a count, write the lower bound yourself: if `a[mid] < x` then `lo = mid + 1`, else `hi = mid`, until lo == hi. With `<=` in place of `<` it becomes the upper bound.

**Worked example 1: searching [2 4 4 4 7 9].** The program prints both bounds and the count for 3 values of x, then decodes the Java result for 3 missing values.

> **Note:** The range must be sorted by the same order you search with, or the answer is silently wrong. On a `set` or `map`, call the member `s.lower_bound(x)`: the free `lower_bound` cannot jump inside a tree, so it walks O(n) steps.
