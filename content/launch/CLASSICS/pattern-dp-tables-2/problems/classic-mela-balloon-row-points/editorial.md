## Problem

**Pop blocks of equal neighbouring balloons to collect the most `k × k` points.**

```text
Input       Output
5           13
2 5 5 2 2
```

Popping the two 5s gives 4. The 2s then join into three, which give 9. The total is 13.

## Understand The Problem

- You may pop any part of a block, but a block is always best popped whole.
- The row closes up, so far balloons can become neighbours.
- Bigger groups are worth much more than small ones.

> **Note:** The points of a stretch depend on balloons outside it, so a stretch alone is not a complete state.

## Coming Up With The Solution

### Example 1: one colour split in three places

Take 1 2 1 3 1. Pop the 2 and the 3 first, 1 point each. Now three 1s touch and give 9. The total is 11. Popping any 1 early gives less.

**Why this example?** It shows that waiting is worth it, and that the group can keep growing.

### Brute force

Try every possible pop and remember each row you meet. At 100 balloons the number of different rows is astronomically large.

### Optimal

First join equal neighbours into runs. Let `solve(l, r, k)` be the best for runs `l` to `r` when `k` balloons of the colour of run `l` wait just before it. One choice is to pop run `l` together with the `k` now. The other choice is to pick a later run `m` of the same colour, clear the runs between them, and carry the `l` balloons into `solve(m, r, ...)`. There are about 100 × 100 × 100 states, each with up to 100 choices, but the real number is much smaller.

## Writing The Solution

Read the input, call `maxPoints`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-mela-balloon-row-point-run]]

The time complexity is O(n⁴) and the extra space is O(n³).

Common mistake: keeping only `l` and `r`, or letting two runs meet but never a third.

**When outside items change the value of a stretch, carry their count in the state.**
