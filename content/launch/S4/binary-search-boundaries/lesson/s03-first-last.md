With first true and last true, the questions about repeats become short. For a sorted array a of size n:

| question | search | result |
|---|---|---|
| first copy of x | first true of `a[i] >= x` | `first`; x is there only if `first < n` and `a[first] == x` |
| last copy of x | last true of `a[i] <= x` | `last`; x is there only if `last >= 0` and `a[last] == x` |
| count of x | both | `last - first + 1`, which is 0 when x is missing |
| count in `[L, R]` | first true of `a[i] >= L`, last true of `a[i] <= R` | `to - from + 1`, again 0 when nothing fits |
| insertion point of x | first true of `a[i] >= x` | `first`, from 0 to n |

**Why is the count 0 for a missing x, with no special case?** If x is missing, every value is either smaller or larger than x. Then `first` is the index of the first value larger than x, and `last` is the index just before it. So `last = first - 1`, and the count is 0. Do this kind of check in your head for every formula you write.

C++ has these built in. `lower_bound` is first true of `a[i] >= x`. `upper_bound` is first true of `a[i] > x`, so `upper_bound - 1` is last true of `a[i] <= x`. `equal_range` returns both at once. Java has none of these for repeats: `Arrays.binarySearch` returns any copy. In Java you write the 2 loops, and that is no extra work once the template is in your fingers.

**Worked example 1** uses a Pune bakery's order list: the minute after opening at which each cake order came in, 15 orders, sorted, with repeats: `4 9 9 15 15 15 15 22 30 30 41 47 47 47 58`. It writes `firstTrue` and `lastTrue` once, as functions that take the question as a lambda, and answers 8 minutes and 4 windows.

- Minute 15: first 3, last 6, count 4.
- Minute 20 has no order: the count is 0, and 20 would go at index 7.
- Minute 60 is after every order: the count is 0 and it would go at index 15, which is n.
- The window from minute 16 to 21 has 0 orders, because `from` is 7 and `to` is 6.

The C++ version checks every answer against `lower_bound`, `upper_bound` and `partition_point`, and the Java version against a plain scan. Both print `second method agrees: yes`.
