Here is the template this course uses everywhere. Learn it by heart, letter by letter. It searches a sorted array for x and returns an index of x, or -1 if x is not there.

```cpp
int search(const vector<int>& a, int x) {
    int lo = 0, hi = (int)a.size() - 1;   // the range still to check: [lo, hi]
    while (lo <= hi) {                    // the range is not empty
        int mid = lo + (hi - lo) / 2;     // the middle, safe from overflow
        if (a[mid] == x) return mid;      // found
        if (a[mid] < x) lo = mid + 1;     // x can only be right of mid
        else hi = mid - 1;                // x can only be left of mid
    }
    return -1;                            // the range is empty: x is not there
}
```

```java
static int search(int[] a, int x) {
    int lo = 0, hi = a.length - 1;        // the range still to check: [lo, hi]
    while (lo <= hi) {                    // the range is not empty
        int mid = lo + (hi - lo) / 2;     // the middle, safe from overflow
        if (a[mid] == x) return mid;      // found
        if (a[mid] < x) lo = mid + 1;     // x can only be right of mid
        else hi = mid - 1;                // x can only be left of mid
    }
    return -1;                            // the range is empty: x is not there
}
```

5 fixed choices make it work. The range is **closed**: both `lo` and `hi` are candidates. The loop runs **while `lo <= hi`**, so a range of 1 cell is still checked. The middle is **`lo + (hi - lo) / 2`**. The compare is **3-way**: equal, less, greater. Both moves **skip `mid`**: `lo = mid + 1` or `hi = mid - 1`.

**The invariant.** Before every round of the loop, this sentence is true: *if x is in the array, its index is between `lo` and `hi`*. It is true at the start, because the range is the whole array. Each move keeps it true, because we only drop cells that are smaller than x (left of `lo`) or larger than x (right of `hi`). Each round makes the range at least 1 shorter, because `mid` itself is dropped, so the loop ends. When it ends, `lo = hi + 1` and the range is empty. By the invariant, x is not in the array, so -1 is right.

**A bonus.** When x is missing, `lo` ends at the number of values smaller than x. That is the index where x would be inserted to keep the array sorted. Every value left of `lo` is smaller than x, and every value right of `hi` is larger.

**Worked example 1** runs the template, with 1 extra line that counts probes, on 12 train numbers at Nagpur junction and on 1000000 ticket numbers `5 · i + 3`. Train 12289 sits exactly in the middle and takes 1 probe. Every other train needs at most 4 probes, and a missing number needs 4 too. On 1000000 tickets no search needs more than 20 probes. A scan from the left needs 1000000 reads for the last ticket. It wins only when x is at the very start: ticket 3 is 1 read for the scan and 19 probes for us.
