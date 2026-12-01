In a contest you will often call the library instead. You met these calls in S3; here is what they mean in terms of the template.

| call | returns | on `35 38 42 42 42 57 61 61 78`, x = 42 |
|---|---|---|
| C++ `lower_bound(b, e, x)` | iterator to the first value ≥ x | `- m.begin()` gives 2 |
| C++ `upper_bound(b, e, x)` | iterator to the first value > x | `- m.begin()` gives 5 |
| C++ `binary_search(b, e, x)` | `bool`: is x there? | `true` |
| Java `Arrays.binarySearch(a, x)` | **some** index of x, or −(insertion point) − 1 | 4 |

**C++ returns iterators.** To get an index, subtract `a.begin()`. If no value is ≥ x, `lower_bound` returns `a.end()`, which is index n; never read `*it` before you check `it != a.end()`. The count of x is `upper - lower`: 5 − 2 = 3 for 42 and 0 for any missing value.

**Java returns 1 `int` with 2 surprises.** On duplicates it returns whichever copy the search hits first. In **worked example 3** that is index 4 for 42, the last copy, not the first. When x is missing it returns −(insertion point) − 1. For x = 50 the insertion point is 5, so it returns -6. The extra − 1 exists because −0 is 0: without it, "missing, would go at index 0" would look like "found at index 0". Decode with `-r - 1`.

Here is a fact that makes this easy to remember. **`Arrays.binarySearch` is our template.** It uses the same closed range, the same `lo <= hi` loop and the same 3-way compare. When x is missing it returns −(`lo` + 1), and `lo` is exactly the insertion point we met in the template section. Worked example 3 rebuilds it in C++ as `javaStyle`, and the 2 programs print the same numbers.

**Writing your own `lowerBound`.** Java has no `lower_bound`, and on duplicates you usually want the first copy. Keep the template loop, but do not stop when you find a match. Remember it as the best answer so far, and keep looking to the left:

```cpp
int lowerBound(const vector<int>& a, int x) {     // first index with a[i] >= x, or n
    int lo = 0, hi = (int)a.size() - 1, ans = (int)a.size();
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        if (a[mid] >= x) { ans = mid; hi = mid - 1; }
        else lo = mid + 1;
    }
    return ans;
}
```

```java
static int lowerBound(int[] a, int x) {           // first index with a[i] >= x, or n
    int lo = 0, hi = a.length - 1, ans = a.length;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        if (a[mid] >= x) { ans = mid; hi = mid - 1; }
        else lo = mid + 1;
    }
    return ans;
}
```

`upperBound` is the same with `a[mid] > x`. Worked example 3 checks both against the C++ library and, in Java, against a plain scan. The next chapter, `binary-search-boundaries`, builds first and last occurrence on this idea in depth.
