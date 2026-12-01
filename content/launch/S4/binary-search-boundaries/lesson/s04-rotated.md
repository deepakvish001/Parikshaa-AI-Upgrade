Take a sorted array and move its first part to the end: `3 10 19 25 38 54 61 67 72 80 88` becomes `61 67 72 80 88 3 10 19 25 38 54`. This is a **rotated sorted array**. It is 2 sorted runs, and every value in the second run is smaller than every value in the first. The place where the second run starts is the **turn**: here index 5, value 3, the smallest value.

The array is not sorted, so the plain template can fail. Search 67 with it: mid = 5, a[5] = 3 is smaller than 67, so it goes right, and 67 at index 1 is lost.

**The key fact.** Cut a rotated array at any mid. At least 1 of the 2 halves, `[lo, mid]` or `[mid, hi]`, is sorted, because the turn can sit in only 1 of them. For a sorted half, 2 compares with its ends tell us whether x can be inside. So the one-pass search, still in the closed template, is:

```cpp
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    if (a[mid] == x) return mid;
    if (a[lo] <= a[mid]) {                        // the left half [lo, mid] is sorted
        if (a[lo] <= x && x < a[mid]) hi = mid - 1;
        else lo = mid + 1;
    } else {                                      // the right half [mid, hi] is sorted
        if (a[mid] < x && x <= a[hi]) lo = mid + 1;
        else hi = mid - 1;
    }
}
return -1;
```

```java
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    if (a[mid] == x) return mid;
    if (a[lo] <= a[mid]) {                        // the left half [lo, mid] is sorted
        if (a[lo] <= x && x < a[mid]) hi = mid - 1;
        else lo = mid + 1;
    } else {                                      // the right half [mid, hi] is sorted
        if (a[mid] < x && x <= a[hi]) lo = mid + 1;
        else hi = mid - 1;
    }
}
return -1;
```

How do we know which half is sorted? If `a[lo] <= a[mid]`, the left half has no turn inside, so it is sorted. If not, the turn is in the left half, and the right half is sorted. Use `<=`, not `<`: when `lo == mid`, in a range of 1 or 2 cells, the left half is the single cell `a[lo]`, and it must count as sorted.

**The second way: find the turn first.** The turn is a first true: the first index with `a[i] <= a[n - 1]`. Every value of the first run is larger than the last value of the array, and every value of the second run is at most the last value, so the answers are F…F T…T. If the array was not rotated at all, the turn is 0. After that, x can only be in the second run if `x <= a[n - 1]`, and only in the first run otherwise, and the plain template on that run finishes the job. This costs 2 searches, but it uses only tools you trust, and you find the turn once for all queries.

**Worked example 2** does both on gate-pass numbers from a printer that started in the middle of its roll. It finds the turn at index 5, value 3, and searches 7 numbers both ways. The 2 ways agree on every number, and the one-pass search never needs more than 4 probes on 11 values. Its last 3 lines belong to the next section.
