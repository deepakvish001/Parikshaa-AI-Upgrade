## Problem

**Count the ordered pairs of branches whose path can be walked with K rupees without going below 0.**

```text
Input    Output
5 2      13
1 2 -2
2 3 3
2 4 -3
4 5 4
```

With 2 rupees, road 1-2 costs 2 and is payable from either side. Road 2-4 costs 3, so it works only after a gain, such as coming from 3. In all 13 ordered trips work.

## Understand The Problem

- The money effect of a road is the same in both directions, but the order of roads is not.
- The trip from a to b and from b to a are two different pairs.
- The check is after every road, not only at the end.

> **Note:** Sums can reach 4·10^13 and the answer 1.6·10^9, so use 64-bit integers.

## Coming Up With The Solution

### Example 1: a short line

Take the line 1-2-3 with effects +4 and -4 and K = 0. Trips 1 to 2 and 1 to 3 work. Trip 2 to 1 works because it gains 4. Trip 2 to 3 and every trip from 3 fail. So 3 trips.

**Why this example?** It shows that the same two roads work in one order and fail in the other.

### Brute force

Walk from every branch while the money stays at least 0. On a long path with gains this is about 1.6 billion steps.

### Optimal

Take the centroid c. For a path a to b through c, the part a to c is walked toward c: its need grows as `need = max(0, need - w)` while going away from c, and its total gives the money `K + sum` on arrival. The part c to b needs the largest drop of its prefix sums. The pair works if the first need is at most K and the drop is at most the money on arrival. Sort both lists and sweep. Subtract the same count inside each subtree, then remove c and repeat in the pieces.

## Writing The Solution

Read the input, call `countTrips`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:courier-trips-that-never-run-d-run]]

The time complexity is O(n log² n) and the extra space is O(n).

Common mistake: using the prefix from c for the first half, although that half is walked in the other direction.

**A path cut at a centroid is two half paths with one number each to compare.**
