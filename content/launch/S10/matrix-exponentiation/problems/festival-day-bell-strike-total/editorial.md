## Problem

**Add the strikes of `c` festival days that are `g` days apart, starting on day `f`.**

```text
Input           Output
1 1 1 1 2 3 3   27
```

The strikes follow 1, 1, 2, 3, 5, 8, 13, 21. Days 2, 5 and 8 hold 1, 5 and 21, so the total is 27.

## Understand The Problem

- `x` and `y` are the strikes of days 1 and 2, and `p`, `q` give the rule.
- `f` is the first festival, `g` the gap and `c` the number of festivals.
- All of `f`, `g` and `c` can be 10^18.

> **Note:** One matrix `M` moves the pair (next day, today) by one day. So `M^g` moves it from one festival to the next.

## Coming Up With The Solution

### Example 1: a small jump

With Fibonacci strikes, `f = 1`, `g = 2` and `c = 3`, the days are 1, 3 and 5 with strikes 1, 2 and 5, total 8.

**Why this example?** The same jump takes every festival to the next, which makes it a series of powers of one matrix.

### Brute force

Walk all days up to the last festival. The last day can be around 10^36, far beyond any loop.

### Optimal

Let `v` be the state of day `f` and `N = M^g`. We need `(I + N + ... + N^(c-1)) v`. Make the 4 by 4 matrix with `N` top left, `I` bottom left and bottom right, and zero top right. Each use moves the state to the next festival and adds the old state to a running sum. Raise it to the power `c` and apply it to `(v, 0)`.

## Writing The Solution

Read the input, call `festivalTotal`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:festival-day-bell-strike-total-run]]

The time complexity is O(log f + log g + log c) and the extra space is O(1).

Common mistake: using `(N^c - I)` divided by `(N - I)`. That matrix may have no inverse.

**To sum powers of a matrix, put the sum inside a bigger matrix.**
