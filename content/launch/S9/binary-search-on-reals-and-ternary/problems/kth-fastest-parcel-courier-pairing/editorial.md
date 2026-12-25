## Problem

**Find the value at place `k` among all `dist[i] / speed[j]` in sorted order.**

```text
Input   Output
2 3 3   4.000000000
6 12
1 2 3
```

The sorted times are 2, 3, 4, 6, 6, 12, so place 3 holds 4.

## Understand The Problem

- Every parcel is paired with every rider, giving `n · m` times.
- `k` can be as large as 2.5·10^9, more than a 32-bit number holds.
- Equal times each take a place.

> **Note:** We only need the value, not which pair made it.

## Coming Up With The Solution

### Example 1: two parcels and two riders

Take distances 3 and 8, speeds 2 and 4, and k = 3. At T = 1.5 rider 2 reaches up to 3 km and rider 4 up to 6 km, so each covers only the first parcel: 2 pairs. That is less than 3. At T = 2 rider 4 reaches 8 km and covers both: 3 pairs. So the answer is 2.

**Why this example?** It shows that the count jumps at real time values, and the answer is the first T where it reaches k.

### Brute force

Build all n · m times and sort them. With 5·10^4 of each, that is 2.5·10^9 numbers, far beyond memory.

### Optimal

Call a time T "enough" when at least k pairings take at most T. If T is enough, every larger T is too, so we can bisect. To count, sort the distances. A rider with speed s covers the parcels with dist ≤ T · s, found by one binary search. Add this over all riders. Sixty rounds give the smallest enough T to high precision.

## Writing The Solution

Read the input, call `kthTime`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:kth-fastest-parcel-courier-pai-run]]

The time complexity is O((n + m) log n + 60 · m log n) and the extra space is O(n + m).

Common mistake: keeping the count in a 32-bit integer, or searching only whole numbers of hours.

**For the k-th value among too many pairs, search the value and count instead of listing.**
