## Problem

**Decide whether all tokens can be put into rows of consecutive numbers, each with at least 3 tokens.**

```text
Input             Output
8                 YES
1 2 3 3 4 4 5 5
```

Token 1 opens the row 1, 2, 3. The spare 3 opens the row 3, 4, 5. The spare 4 and then a 5 extend the first row.

## Understand The Problem

- A row goes up by exactly 1 each step.
- Equal numbers must go to different rows.
- A row of 1 or 2 tokens is not allowed.

> **Note:** The list is sorted, so when you reach a number, all smaller numbers are already placed.

## Coming Up With The Solution

### Example 1: a long row next to a short one

Take 2, 3, 4, 5, 6, 6, 7, 8. Token 2 opens 2, 3, 4. Then 5 extends it and waits for 6. The first 6 extends it again. The second 6 finds no waiting row, so it opens 6, 7, 8. All tokens are used.

**Why this example?** If 5 had opened the row 5, 6, 7 first, the other 6 and the 8 would be left alone. So extending must come first.

### Brute force

Try for every token each row it could join, and also a new row. The number of ways grows exponentially, so it only works for about 15 tokens.

### Optimal

Go from small to large. If a row is waiting for `x`, give it this `x`: that row is already long enough, so it costs nothing. Otherwise `x` can only be the first token of a new row, which needs `x+1` and `x+2` now. If they are not free, no split exists. Two arrays of counts are enough.

## Writing The Solution

Read the input, call `canSplit`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-price-tags-runs-of-thr-run]]

The time complexity is O(n + V), V is the largest number and the extra space is O(V).

Common mistake: starting a new row whenever three numbers are available. It can steal the numbers that a second row needed.

**Extend an old run before you start a new one, and start only with three in hand.**
