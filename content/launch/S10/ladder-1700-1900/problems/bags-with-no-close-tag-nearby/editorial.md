## Problem

**For each stretch count the bags that have no other bag of the stretch within `D` in tag number.**

```text
Input            Output
5 3 2            1
10 20 11 30 19   3
1 5              3
2 4
3 5
```

In the whole belt, 10 and 11 are within 2 of each other, and 20 and 19 too. Only 30 has no look-alike.

## Understand The Problem

- The difference `|w[i] − w[j]| ≤ D` is what matters, not the order of the tags.
- A look-alike outside the stretch does not count.
- With 30000 queries we cannot walk every stretch.

> **Note:** The nearest look-alike in position is needed, and it may not be the closest in tag number.

## Coming Up With The Solution

### Example 1: three bags and `D = 5`

Tags 8, 14, 10. Bag 3 has tag 10, and both 8 and 14 are within 5 of it. The closest tag number is 8, at bag 1, but the nearest look-alike on the belt is bag 2. So bag 3 is clear in a stretch only when the stretch starts at bag 3: the stretch 2 to 3 is already spoiled.

**Why this example?** It shows that we ask for the latest position among all close values.

### Brute force

Compare all pairs in each stretch. It costs `q · n²`.

### Optimal

For bag `i` let `L` be the latest earlier bag within `D` and `R` the first later one. A segment tree over the sorted tag values, storing the latest position of each, gives `L` with one range maximum; run it on the reversed belt for `R`. Bag `i` is clear in `[l, r]` when `l` is in `(L, i]` and `r` is in `[i, R)`. That is a rectangle in the plane of `(l, r)`, and each query is a point. Sweep `l`: when a rectangle starts, add 1 on its range of `r`; when it ends, subtract it. A Fenwick tree with range add and point value answers the queries of that `l`.

## Writing The Solution

Read the input, call `countClear`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:bags-with-no-close-tag-nearby-run]]

The time complexity is O((n + q) log n) and the extra space is O(n + q).

Common mistake: looking only at the closest tag value instead of the latest position of any close value.

**Turn "no conflict inside [l, r]" into a rectangle of good queries for each item.**
