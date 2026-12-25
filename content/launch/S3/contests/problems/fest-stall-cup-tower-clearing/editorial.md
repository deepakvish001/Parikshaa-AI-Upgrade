## Problem

**Simulate the tower and print the cups that stay.**

```text
Input         Output
6             1
4 3 3 2 2 3   4
```

The pair of 2s leaves first, which lets the last 3 join the two 3s below it.

## Understand The Problem

- Cup `v` vanishes only as part of `v` cups of `v` that lie together at the top.
- The check happens after every cup.
- Cups uncovered by a removal keep counting.

> **Note:** Cup number 1 vanishes as soon as it is put.

## Coming Up With The Solution

### Example 1: one group inside another

Put 3, 3, 2, 2, 3. The runs are (3,2), then (2,2) which clears, then the last 3 makes (3,3), which clears too.

**Why this example?** The inner group has to go before the outer one can finish.

### Brute force

After every cup count the equal cups from the top. A tall block of large numbers makes this quadratic.

### Optimal

Only the top changes, so use a stack. Store each block of equal cups as one pair of number and count. A new cup either increases the top count or starts a new pair. When the count equals the number, pop the pair. The pair below is then on top with its old count. It can never already be full, so one check per cup is enough.

## Writing The Solution

Read the input, call `cupsLeft`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:fest-stall-cup-tower-clearing-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: counting cups of a number anywhere in the tower instead of only the block at the top.

**Store runs, not single items, when only the run length matters.**
