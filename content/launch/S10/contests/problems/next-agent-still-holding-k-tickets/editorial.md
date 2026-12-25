## Problem

**Keep the open tickets of each seat under range changes and find the first seat from `p` with at least `k`.**

```text
Input     Output
4 5       2
2 7 4 1   2
3 1 5     3
2 1 3 5
3 1 2
1 3 4 6
3 3 6
```

Closing 5 empties seats 1 and 3 but leaves 2 tickets at seat 2, so later questions see those values.

## Understand The Problem

- A closing event never pushes a seat below `0`.
- Because of that clamp, the order of events matters.
- A question asks for the leftmost seat at or after `p`.

> **Note:** Values pass `2^31`, so use 64-bit numbers.

## Coming Up With The Solution

### Example 1: closed tickets stay closed

Take seats 3 and 8. Close 5: they hold 0 and 3. Add 4: they hold 4 and 7. Adding the sum of the changes, -1, would give 2 and 7, which is wrong for seat 1.

**Why this example?** The clamp cannot be replaced by a single sum.

### Brute force

Change every seat of the range and scan from `p`: about 600 million steps at the largest size.

### Optimal

Each change maps `x` to `max(x + a, b)`: adding is `(v, 0)` and closing is `(-v, 0)`. Two changes in a row are again one such map, `(a + c, max(b + c, d))`. The map never changes the order of values, so the maximum of a block maps the same way. Keep a segment tree of maxima with this pair as the lazy tag. To answer, skip blocks that end before `p` or whose maximum is below `k`, and try the left child first.

## Writing The Solution

Read the input, call `nextLoaded`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:next-agent-still-holding-k-tic-run]]

The time complexity is O((n + q) log n) and the extra space is O(n).

Common mistake: keeping two separate tags and applying them in a fixed order.

**If an update is a function, find how two of them compose.**
