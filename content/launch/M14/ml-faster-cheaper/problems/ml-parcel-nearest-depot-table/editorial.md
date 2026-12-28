## Problem

**For every parcel find the depot with the smallest squared distance, and that distance.**

```text
Input   Output
2       0 5
3 2 2   1 2
1 2     0 25
5 1     2 1
3 4
0 0
6 0
1 3 1
7
10
3
8
```

The parcel (3, 4) is 9 + 16 = 25 away from both depots, so the smaller number 0 is printed.

## Understand The Problem

- Each row of `parcels` and `depots` is one point with `d` numbers.
- The squared distance is asked, so no root is needed.
- With equal distances the smaller depot number wins.

> **Note:** All values are whole and stay under 2 to the power 53, so `float64` holds every product exactly and ties are real ties.

## Coming Up With The Solution

### Example 1: one parcel, two depots

Parcel (2, 1) and depots (3, 3) and (1, 0). The products are 9 and 2. The depots' squared lengths are 18 and 1. So length minus twice the product is 0 and -3. Add the parcel's own 5: the distances are 5 and 2, and depot 1 wins.

**Why this example?** The bigger product belongs to the farther depot, so the product alone cannot decide.

### Brute force

Loop over every pair and every number. The largest day has 160 million steps, far too slow in plain Python.

### Optimal

Open the square. The parcel's own part is the same along a row and the depot's own part is the same along a column. Only the middle part needs both, and for all pairs it is one matrix product of shape `(n, m)`. Work on that table in place, so there is just one big array. The parcel's part cannot change which depot wins, so add it at the end to the chosen values only.

## Writing The Solution

Read the input, call `nearest_depot`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n m d) and the extra space is O(n m).

Common mistake: Subtracting with an extra axis. It is right, but it makes `d` big tables where one is enough, and the memory ends.

**Open the square, and a table of distances becomes one matrix product.**
