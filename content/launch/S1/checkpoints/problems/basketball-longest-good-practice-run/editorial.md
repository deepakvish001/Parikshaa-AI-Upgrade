## Problem

**Find the longest stretch of days in a row with at least k baskets.**

```text
Input           Output
7 5             3
6 8 2 5 9 7 1
```

With a target of 5, days 1 and 2 are good, day 3 is not, days 4, 5 and 6 are good and day 7 is not. The longest stretch is 3.

## Understand The Problem

- `k` is the target for one day.
- Only days next to each other can be in one run.
- When no day reaches the target the answer is 0.

> **Note:** A run is broken by a single bad day.

## Coming Up With The Solution

### Example 1: a week with two runs

Take `k = 4` and the days 4, 5, 6, 1, 7, 8. The run goes 1, 2, 3, so the best is 3. Day 4 has 1 basket, so the run drops to 0. Then it goes 1, 2. The best stays 3.

**Why this example?** The longer run comes first, so printing only the last run would give 2 and be wrong.

### Brute force

Start a count at every day and move forward while the days are good. It is correct, but it counts the same days again and again.

### Optimal

Read the days one by one and keep two numbers. `run` is the number of good days that end today. `best` is the largest `run` so far. On a good day `run` grows by one. On a bad day it goes back to 0. After each day, update `best` if `run` is larger.

## Writing The Solution

Read the input, call `longestRun`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:basketball-longest-good-practi-run]]

The time complexity is O(n) and the extra space is O(1).

Common mistake: forgetting to reset the run on a bad day, so that all good days are counted together. Another one is to print `run` at the end instead of `best`.

**Keep the current streak and the best streak apart.**
