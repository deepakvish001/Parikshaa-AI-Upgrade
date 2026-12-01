Every search in this chapter had the same shape. We wrote a yes/no question `ok(i)` and checked that its answers run F…F T…T, or T…T F…F. Then the template found the boundary. Such a question is a **predicate**, and learning to see one is the real skill of this chapter. A 4-step recipe:

1. **Say the answer as a boundary**: "the smallest i such that ...", or "the largest i such that ...".
2. **Check that the predicate is monotone.** If `ok(i)` is true, is `ok(i + 1)` true too? Try to break it with a tiny example, with repeats and with equal neighbours.
3. **Choose `lo`, `hi` and the default.** The range must hold the answer. The default says what "no true at all" means.
4. **Run the template**, and check for the default before you use `ans`.

| question | predicate | shape |
|---|---|---|
| first copy of x | `a[i] >= x` | F…F T…T |
| last copy of x | `a[i] <= x` | T…T F…F |
| turn of a rotated array, no repeats | `a[i] <= a[n - 1]` | F…F T…T |
| peak of a bitonic array | `a[i] > a[i + 1]` | F…F T…T |
| k-th of 2 sorted arrays | `B[k - i - 1] <= A[i]` | F…F T…T |
| first minute with at least k buses | `t / 7 + t / 11 >= k` | F…F T…T |

The last row is different. Its t is not an index into an array: it is a **minute**, from 1 to 10^18. The template does not care. It needs only a range and a monotone predicate. **The predicate program** solves it: depot A sends a bus every 7 minutes and depot B every 11, and we want the first minute by which at least k buses have left. For k = 10 the answer is minute 44: by then 6 + 4 = 10 buses have left, and at minute 43 only 9. For k = 10^17 the answer is 427777777777777779, found in 60 probes. 2^60 is about 1.15 · 10^18, so about 60 probes cover the whole range.

2 things change when the range is that big. `lo`, `hi`, `mid` and `ans` must be `long long` in C++ and `long` in Java, because an `int` stops at 2147483647. And `mid = lo + (hi - lo) / 2` becomes a must: here `lo + hi` still fits, but as soon as `hi` can be near 9.2 · 10^18 it would not.

**partition_point.** On an array, C++ can run the search for you. `partition_point(b, e, p)` expects `p` to be true on a first part and false after it, and returns the first element where `p` is false. So to get the first true of `ok`, pass the **opposite** of `ok`. The predicate program does this on a short list of minutes: `partition_point` with `buses(t) < 6` lands on minute 33, index 3. Java has no such call; the same loop with `ans` does it in 6 lines. The next chapter, `binary-search-on-answer`, is all about searches on a value like the minute here.
