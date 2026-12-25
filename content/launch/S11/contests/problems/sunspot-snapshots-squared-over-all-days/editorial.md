## Problem

**Add the square of the fewest number of snapshots over every set of places.**

```text
Input   Output
3 2     16
1 2 5
```

Only the three sets that hold 5 together with 1 or 2 need two snapshots, so the total is 4 cheap sets plus three costs of 4.

## Understand The Problem

- A snapshot shows a stretch of length `L`; the best plan starts each one at the leftmost spot not yet shown.
- Places with equal positions are different places.
- The answer is taken modulo `998244353`.

> **Note:** Count places, not sets.

## Coming Up With The Solution

### Example 1: two near places and a far one

Places 0, 1, 10 with `L = 1`. A snapshot starts at 0 in 4 sets, at 1 in 2 sets (0 empty) and at 10 as first or second snapshot. Every start is counted once per set.

**Why this example?** It shows that a start depends only on the last earlier start.

### Brute force

Try all `2^n` sets and cover each greedily. With `n = 100000` this is impossible.

### Optimal

Sort the positions. A snapshot starts at place `i` if `i` has a spot and the previous start `j` has `p[j] + L < p[i]`. The places inside `j`'s stretch are free, those between the stretch and `i` are empty, and those after `i` are free. Keep `ways[i]` and `order[i]`, the sum of the snapshot's number. A new start gets number one more than its previous start. The square is the sum of `2k - 1`, so place `i` adds `(2·order − ways)·2^(n−1−i)`. Since valid `j` form a prefix that only grows, two running sums are enough.

## Writing The Solution

Read the input, call `snapshotCost`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:sunspot-snapshots-squared-over-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: summing `K` and squaring at the end, or forgetting that the free places inside the old stretch double the count.

**To sum a square of a count, give the k-th item the weight 2k - 1.**
