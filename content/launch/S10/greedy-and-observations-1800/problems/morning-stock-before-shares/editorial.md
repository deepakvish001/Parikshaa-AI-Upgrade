## Problem

**Find the smallest number of tomatoes to load so that all buyers are served and at least `F` remain.**

```text
Input   Output
4 20    42
11 3
11 3
11 3
11 3
```

Going back from 20 with four equal buyers gives 25, 30, 36 and 42. So 42 is the smallest load.

## Understand The Problem

- A buyer takes a share that depends on the stock, then a fixed `c`.
- The stock must never drop below 0.
- Answers above `10^15` are printed as `-1`.

> **Note:** The share is rounded down, so the step back needs care.

## Coming Up With The Solution

### Example 1: two buyers with half shares

Take `F = 2`, buyers `(2, 0)` and `(2, 1)`. Before the last buyer, `m = 3` must survive the share, so `s = 3 + 2 = 5`. Before the first, `m = 5`, so `s = 5 + 4 = 9`. Check: 9 gives 5, then 5 gives 3 and 2.

**Why this example?** It shows that each buyer only needs the number required by the buyers after him.

### Brute force

Guess a stock, serve all buyers forwards, and halve the range of guesses. That costs about 50 passes over the buyers. Trying 0, 1, 2 and so on would be far too slow.

### Optimal

Keeping more before a buyer never leaves less after him. So work backwards with one number, the smallest stock needed. A buyer needs `m = need + c` to survive the share. What survives from `s` is `ceil(s(d-1)/d)`, which is at least `m` exactly when `s(d-1) > (m-1)d`. The smallest such `s` is `m + floor((m-1)/(d-1))`. If `m = 0`, nothing is needed. The need never goes down as we go back, so once it passes `10^15` we can stop.

## Writing The Solution

Read the input, call `morningStock`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:morning-stock-before-shares-run]]

The time complexity is O(n) and the extra space is O(1).

Common mistake: writing `m*d/(d-1)` or `m + m/(d-1)`, which is one too large when `d - 1` divides `m`.

**When a process only grows with its start, run it backwards and take the smallest value at each step.**
