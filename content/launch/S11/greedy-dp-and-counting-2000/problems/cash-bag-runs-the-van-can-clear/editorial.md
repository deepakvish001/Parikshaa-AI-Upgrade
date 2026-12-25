## Problem

**Count the blocks of neighbouring bags that the van can clear in at most `K` trips.**

```text
Input     Output
4 10 2    8
6 7 5 3
```

In `6 7 5 3` with `C = 10`, the run `6 7 5` needs three trips, and so does the whole row. The other 8 runs need at most two.

## Understand The Problem

- A trip carries at most two bags.
- The bags of one trip do not have to be neighbours.
- Only the run itself must be a block.

> **Note:** Adding a bag to a run never lowers the trips it needs. So for each right end the good starts form a suffix.

## Coming Up With The Solution

### Example 1: a run with one bag that has no partner

Take `C = 10` and bags `8, 6, 3, 2`. Bag 8 can go only with a bag of at most 2, and bag 6 with a bag of at most 4. Pairing `8+2` and `6+3` gives 2 trips.

**Why this example?** It shows that the heaviest bags have the smallest room, so partners must be given with care.

### Brute force

Sort every run and pair the heaviest with the lightest. There are about `n^2/2` runs, so this is far too slow.

### Optimal

Since good starts form a suffix, move two pointers. The window needs `bags - pairs` trips. Heavy bags pair only with light ones. Write a light bag as `(` at its weight `w` and a heavy bag as `)` at its room `C - w`. A heavy-light pair fits exactly when `(` comes before `)`, so the largest number of such pairs is the number of matched brackets. Light bags left over pair among themselves. Two neighbour blocks of brackets merge with `min(open of left, close of right)`, so a segment tree keeps the counts while bags come and go.

## Writing The Solution

Read the input, call `countRuns`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:cash-bag-runs-the-van-can-clea-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: placing `)` before `(` at the same number. Then two bags of total exactly `C` are lost.

**When a greedy is bracket matching, it can be merged, and a merged greedy can slide.**
