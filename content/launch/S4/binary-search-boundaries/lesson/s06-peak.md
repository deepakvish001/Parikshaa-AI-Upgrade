A **peak** is a cell that no neighbour beats. In this section neighbours are never equal, so a peak is strictly higher than each neighbour it has; the first and the last cell have only 1 neighbour. A **bitonic** array rises strictly and then falls strictly, like the heights along a ghat road: `120 340 515 790 1020 1385 1210 960 700 455 210`. It has exactly 1 peak, its maximum.

Ask at each index i from 0 to n − 2: "does the road go down here, is `a[i] > a[i + 1]`?". On a bitonic array the answers are F…F T…T, and the first true is the peak. If there is no true at all, the road only goes up, and the peak is the last cell. So the peak is a first true with the default n − 1:

```cpp
int lo = 0, hi = n - 2, ans = n - 1;          // never going down: the peak is the last cell
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    if (a[mid] > a[mid + 1]) { ans = mid; hi = mid - 1; }   // going down at mid
    else lo = mid + 1;                                      // going up at mid
}
```

```java
int lo = 0, hi = n - 2, ans = n - 1;          // never going down: the peak is the last cell
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    if (a[mid] > a[mid + 1]) { ans = mid; hi = mid - 1; }   // going down at mid
    else lo = mid + 1;                                      // going up at mid
}
```

The range stops at n − 2, so `a[mid + 1]` is always inside the array. With n = 1 the loop does not run, and the answer is index 0.

**Any array, any peak.** Now take values that go up and down many times, like hourly temperatures: `18 21 19 23 26 24 27 31 29 25 28 22`. They have 4 peaks, and the question is no longer monotone. Run the same code anyway: it still returns a peak. The reason is again an invariant. `lo` only moves past a mid where the values go up, so the cell left of `lo` is lower than `a[lo]`. `ans` is always `hi + 1`, and either `a[ans] > a[ans + 1]` or `ans = n - 1`. When the loop ends, `lo = hi + 1 = ans`, so `a[ans]` is higher than both its neighbours. Think of it as walking uphill: you always reach a top, and each probe tells you which way is up.

**Searching in a bitonic array.** Find the peak p once. Then `[0, p]` rises and `[p + 1, n - 1]` falls, and each part is a normal search. On the falling part, flip the compares: there, `a[mid] > x` means x is further right.

**Worked example 3** runs the peak search on the ghat road, on a road that only goes up, on one that only goes down, on 1 point and on the zigzag temperatures. It prints the mids it looked at and checks each answer against its neighbours. On the ghat road it looks at indices 4, 7 and 5 and finds the top, 1385 m at index 5. On the temperatures it finds the peak 31 at index 7, 1 of the 4 peaks.
