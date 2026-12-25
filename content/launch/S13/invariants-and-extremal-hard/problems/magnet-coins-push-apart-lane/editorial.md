## Problem

**Count the pushes until every square has at most one coin.**

```text
Input   Output
2       14
4 4
0 4
```

The pile on 0 needs 1 push for its second coin, 0 for the third and 4 for the fourth: 5 pushes. The pile on 4 needs 1 push for its second coin, 0 for the third, and 4 · 2 = 8 for the fourth, because the nearest empty squares are then 0 and 6. The total is 14.

## Understand The Problem

- The squares go on forever in both directions, also to negative numbers.
- The piles come in any order.
- The answer can pass 32 bits: one pile of 200000 coins needs more than 10^14 pushes.

> **Note:** The order of the pushes is free, so we may choose the order that is easiest to count.

## Coming Up With The Solution

### Example 1: a coin near the end of a block

Squares 1, 2, 3, 4 are full and one more coin lands on 2. The nearest empty squares are 0 and 5. After (2 - 0) · (5 - 2) = 6 pushes the squares 0, 1, 2, 4, 5 are full and 3 is empty: 0 + 5 - 2 = 3.

**Why this example?** The hole is not where the coin landed, but at the mirrored place.

### Brute force

Play all pushes one by one. For one pile of S coins this is about S^3 / 24 pushes, hopeless for S = 200000.

### Optimal

Put the coins down one at a time. A coin on an empty square costs nothing. If it lands on the full square x between the nearest empty squares l and r, the settled block goes from l to r with one hole. A push keeps the sum of positions, so the hole is at l + r - x. A push raises the sum of squared positions by 2, which gives (x - l)(r - x) pushes. Go through the piles from left to right and keep the empty squares on each side of x as segments in two stacks. Every coin and every step to a new x changes only the tops.

## Writing The Solution

Read the input, call `totalPushes`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:magnet-coins-push-apart-lane-run]]

The time complexity is O(n log n + S), S is the number of coins and the extra space is O(n + S).

Common mistake: leaving the hole at x itself. This is right only when x is in the middle of its block.

**If order does not matter, choose a good order, and let what stays constant tell you the result.**
