## Problem

**Add up, over every window of days, the largest number of hearings that fit inside it.**

```text
Input   Output
4 8     43
1 2
2 3
4 5
7 7
```

The greedy from day 1 takes the hearings ending on days 2, 5 and 7. They are inside 7, 4 and 2 windows, which makes 13.

## Understand The Problem

- A window is fixed by its first day `x` and its last day `y`.
- A hearing counts only if it starts at `x` or later and ends at `y` or earlier.
- `T` can be `10^9`, so you cannot visit the days one by one.

> **Note:** For a fixed `x`, the earliest-finish greedy does not depend on `y`. A larger `y` only lets the same chain go further.

## Coming Up With The Solution

### Example 1: two hearings on a 6 day calendar

Take `T = 6` and hearings `2..3` and `5..6`. From day 1 or 2 the chain has both: 4 windows reach day 3 and 1 window reaches day 6, so the value is 5. From days 3, 4 and 5 only the second one is left, value 1. The total is 5 · 2 + 1 · 3 = 13.

**Why this example?** It shows that many first days share one value, and that each chain link adds the number of last days that reach it.

### Brute force

Run a DP over the last days for every first day. It needs about `T` squared steps, which is hopeless for `10^9` days.

### Optimal

Change the question from "for each window, which hearings" to "for each hearing in the chain, how many windows". With `x` fixed, the chain takes the earliest end `e`, which adds 1 to the `T - e + 1` windows that reach `e`. Then it continues from day `e + 1`, so `F(x) = T - e + 1 + F(e + 1)`. `e` changes only at start days. Visit them from right to left, keep the smallest end, and use binary search to find the next start day after `e`. Multiply each value by the number of first days that share it, with the remainder taken first.

## Writing The Solution

Read the input, call `totalHearings`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:hearings-fitted-into-every-dat-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: letting the next hearing start on day `e`, or multiplying before taking the remainder.

**When a greedy forms a chain, share the chain between all its starting points.**
