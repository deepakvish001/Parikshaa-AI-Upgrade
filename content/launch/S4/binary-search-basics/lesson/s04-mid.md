The template is short, so every character matters. Here are the 2 bugs that the 5 fixed choices prevent.

**Bug 1: overflow in mid.** The textbook middle is `(lo + hi) / 2`. In `int`, `lo + hi` can pass 2^31 − 1 = 2147483647 before the division. With array indices this needs an array of over 10^9 cells, which is rare. But the same search runs over numbers, not only indices, and there `lo = 1500000000` and `hi = 2000000000` are normal. Their sum, 3500000000, does not fit. In Java the sum wraps around to a negative number, and the "middle" comes out as -397483648. In C++ signed overflow is **undefined behaviour**: the program may print anything or crash.

`lo + (hi - lo) / 2` never builds the big sum. `hi - lo` is at most the size of the range, so it fits, and half of it added to `lo` stays between `lo` and `hi`. It gives the same value as `(lo + hi) / 2` whenever both are non-negative. In Java you will also see `(lo + hi) >>> 1`, which treats the wrapped sum as unsigned. It is correct, but it works only in Java and only for non-negative bounds, so we keep 1 form for both languages.

**Bug 2: the infinite loop.** It comes from a move that does not shrink the range. Look at this attempt to find the first index with `a[i] >= x`:

```cpp
int lo = 0, hi = (int)a.size();
while (lo < hi) {
    int mid = lo + (hi - lo) / 2;
    if (a[mid] < x) lo = mid;     // BUG: should be lo = mid + 1
    else hi = mid;
}
```

```java
int lo = 0, hi = a.length;
while (lo < hi) {
    int mid = lo + (hi - lo) / 2;
    if (a[mid] < x) lo = mid;     // BUG: should be lo = mid + 1
    else hi = mid;
}
```

When `hi = lo + 1`, the middle rounds down to `lo`. If `a[lo] < x`, the move sets `lo = mid`, which is `lo` again. Nothing changes, and the loop spins forever. In **worked example 2**, on `4 9 15 23 30` with x = 23, the range gets stuck at `lo 2 hi 3` from step 3 on; the program stops it with a guard after 6 steps.

Our template cannot do this, because both moves skip `mid`: every round drops at least 1 cell. The test for any binary search you write: **take a range of 2 cells and check that every branch makes it smaller.**

**Bug 3: the wrong loop condition.** `while (lo < hi)` with our moves stops when 1 cell is left, without checking it. Worked example 2 searches for 30, the last value: the loop ends with `lo 4 hi 4` and returns -1, though `a[4]` is 30. With `lo <= hi` it returns 4.

> **Note:** There is a second common form with a **half-open** range `[lo, hi)`: `hi = n`, `while (lo < hi)`, and `hi = mid` instead of `hi = mid - 1`. It is correct too, and the library uses it. Mixing the 2 forms is what causes bugs 2 and 3. This course writes the closed form `[lo, hi]` everywhere.
