## Problem

**Find the shortest row that can be reached by trading two equal neighbours for one leaf of the other kind.**

```text
Input   Output
3       1
MMNM    2
MN      1
MNMNN
```

The first and third rows have equal neighbours and their sum is not divisible by 3, so one leaf is possible. The second row, `MN`, has no equal neighbours.

## Understand The Problem

- A trade needs two neighbours of the same kind.
- The order of trades is yours, and it changes what you end with.
- Every row is separate.

> **Note:** A row with no equal neighbours is stuck, however long it is.

## Coming Up With The Solution

### Example 1: a row whose sum is divisible by 3

Take `MMMN`. The values are 1, 1, 1 and 2, so the sum is 5 and one leaf is possible: `MMMN` becomes `MNN`, then `MM`, then `N`. Now take `MMMM`: the sum is 4, and again one leaf is left. But `MMM` has sum 3: it becomes `NM` or `MN` and stops at 2.

**Why this example?** It shows what the sum modulo 3 allows and what it forbids.

### Brute force

For every piece of the row, try every split to see which single leaf it can become. This is cubic, far too slow for 200000 leaves.

### Optimal

Give `M` the value 1 and `N` the value 2. Trading `MM` turns 2 into 2, and trading `NN` turns 4 into 1. So the sum modulo 3 never changes. A single leaf has value 1 or 2, so a sum divisible by 3 needs at least 2 leaves. A row with at least one equal pair can always be traded down to that bound, as long as the order is chosen with care. A row with no equal pair stays as it is.

## Writing The Solution

Read the input, call `shortestRow`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:leaf-row-trade-until-shortest-run]]

The time complexity is O(n) per row and the extra space is O(1).

Common mistake: trading the first equal pair you see. This can leave a long alternating row, although a better order reaches 1 or 2.

**When the order of moves is free, look for what no move can change.**
