## Problem

**Choose k races in a row to miss so that the final rating is highest.**

```text
Input             Output
5 2 50 40 70      70 2
30 -25 -25 5 10
```

Without races 2 and 3 the rating goes 70, 70, 70.

## Understand The Problem

- The rating is clamped after every race, not only at the end.
- The missed races are one block of exactly k.
- On a tie the earliest block wins.

> **Note:** Because of the clamps, the block with the worst total is not always the best one to miss.

## Coming Up With The Solution

### Example 1: a floor that hides a loss

Take start 10, floor 10, ceiling 20 and changes -8, 6, -3 with k = 1. Missing race 1 gives 16 then 13. Missing race 2 gives 10 then 10. Missing race 3 gives 10 then 16. So 16 by missing race 3.

**Why this example?** The biggest loss costs nothing here, because the floor already absorbs it.

### Brute force

Replay the season once for every block. With n = 100000 and k = 50000 that is about 2.5 billion steps.

### Optimal

One race is the function "add d, clamp into [L, H]". Two such functions joined give another of the same shape, "add s, clamp into [a, b]". So build it for every suffix from the back: the new shift is `d + s`, and the new bounds are `L + s` and `H + s` clamped into the old `[a, b]`. Then walk forward with the real rating and apply the suffix after each block.

## Writing The Solution

Read the input, call `bestFinal`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:dry-dock-miss-k-races-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: using prefix sums. They are wrong as soon as a floor or a ceiling is touched.

**Clamped additions compose, so suffixes can be prepared like sums.**
