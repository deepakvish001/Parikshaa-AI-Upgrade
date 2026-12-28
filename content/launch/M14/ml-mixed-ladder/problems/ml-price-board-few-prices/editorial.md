## Problem

**For every board size up to `k`, find the smallest weighted squared loss when prices may only be rounded down.**

```text
Input         Output
2             949 29 9
4 3           0 0 0 0
30 10 12 33
1 2 5 1
2 4
7 7
3 4
```

With one price the board must show 10, since 10 rupees is the lowest label. The second price goes to 30, because 30 and 33 lose most. The third saves the five buyers of the 12 rupee thing.

## Understand The Problem

- Each thing goes to the highest board price that is not above its label.
- `sold` multiplies the loss.
- More prices never hurt, so the numbers do not rise.

> **Note:** With rounding to the nearest price a group would use its average. The rule of the owner moves the best price to the lowest label of the group.

## Coming Up With The Solution

### Example 1: three labels

Labels 2, 3, 7, each sold once. One price: 0 + 1 + 25 = 26. Two prices: cut before 3 gives 0 + 16 = 16, cut before 7 gives 1 + 0 = 1. The best is 1. Three prices: 0.

**Why this example?** It shows that the cut belongs where the run after it starts, and that every cut has to be tried.

### Brute force

Try every set of labels as the board. With 2000 labels there are 2^1999 sets.

### Optimal

Sort. In a best board the things that share a price are neighbours, and their price is the lowest label. With $S_0, S_1, S_2$, the sums of $w$, $wp$ and $wp^2$ over a run with lowest label $q$, the loss is $S_2 - 2 q S_1 + q^2 S_0$. Store it for all runs. Then for each new price take, for every end, the best start of the last run. One round is one addition and one minimum over the table.

## Writing The Solution

Read the input, call `board_losses`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(k n^2) and the extra space is O(n^2).

Common mistake: Keeping the best board of two and only adding a third price. The old prices may have to move.

**Sort, price every run once, then grow the board one price at a time.**
