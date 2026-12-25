## Problem

**Count the balls between `L` and `R` on which `a^k mod m` equals `b`, and give the first one.**

```text
Input         Output
5             3 2
2 4 7 0 10    0 -1
2 3 7 0 10    1 6
2 1 7 4 8     0 -1
3 7 10 4 6    4 6
3 9 10 3 20
```

With `a = 2`, `m = 7` the board is periodic with period 3 and first shows 4 on ball 2. Inside 0 to 10 these are balls 2, 5 and 8.

## Understand The Problem

- The board on ball `k` shows `a^k mod m`.
- Since `a` and `m` share no factor, the list returns to 1 and repeats from the start.
- A `b` that never appears gives `0 -1`.

> **Note:** `R` is 10^15, so the balls cannot be played. `m` is up to 10^9, so even one period is long.

## Coming Up With The Solution

### Example 1: a window that starts after the first hit

Take `a = 3`, `m = 7`, `b = 2`. The board shows 1, 3, 2, 6, 4, 5 and then repeats, so 2 first appears on ball 2 and the period is 6. For the window 5 to 20, move from 2 up in steps of 6: ball 8 is the first. Then 14 and 20 also fit, so the answer is `3 8`.

**Why this example?** The first hit lies before the window, which a careless solution forgets to move.

### Brute force

Play every ball up to `R`. With `R` at 10^15 it never finishes.

### Optimal

The hits are `k0`, `k0 + p`, `k0 + 2p` and so on, where `k0` is the first hit and `p` the order of `a`. To find the smallest `k ≥ 1` with `a^k = b`, pick `n` just above `√m` and write `k = i·n - j`. The equation becomes `a^(i·n) = b·a^j`. Put all `b·a^j` in a table, keeping the largest `j`, then walk `i = 1, 2, …`. Use it for `b`, and for 1 to get `p`. When `b` is 1, `k0` is 0. Finally raise `k0` to at least `L` and divide the rest of the window by `p`.

## Writing The Solution

Read the input, call `ballWindow`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:maths-scoreboard-multiplier-ba-run]]

The time complexity is O(t · √m) and the extra space is O(√m).

Common mistake: taking `m - 1` as the period. The order of `a` can be much smaller, or `m` can be composite.

**One discrete log for the first hit, one for the period, then plain division.**
