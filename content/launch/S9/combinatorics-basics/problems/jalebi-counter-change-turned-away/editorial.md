## Problem

**Add, over all queues, the number of buyers turned away for lack of change.**

```text
Input   Output
4 4 0   93
```

With `4` and `4` and no notes, the queues that lose at least `1, 2, 3, 4` buyers number `56, 28, 8, 1`. Their total is `93`.

## Understand The Problem

- A queue is just the order of the two kinds of notes, so there are `C(n+m, m)` queues.
- A turned away buyer changes nothing in the drawer.
- When `f ≥ m` nobody is ever turned away.

> **Note:** Let the drawer count go negative in your head. Let `D` be the deepest that tens minus twenties falls below zero.

## Coming Up With The Solution

### Example 1: two tens and three twenties

Take `n = 2`, `m = 3`, `f = 0`. The levels are `s = 1, 2, 3`. Level `1` is at most `m - n = 1`, so all `10` queues reach it. Level `2` is reached by `C(5, 1) = 5` queues and level `3` by `C(5, 0) = 1`. The sum is `16`.

**Why this example?** It shows the forced level that every queue reaches.

### Brute force

List all `C(n+m, m)` queues and walk through each. At these limits their number has hundreds of thousands of digits.

### Optimal

In the imaginary walk, a new buyer is turned away exactly when the walk reaches a new low below `-f`. So the number turned away is `max(0, D - f)`. A number `x` equals the count of `d ≥ 1` with `x ≥ d`, so we count queues reaching `-s` for each `s` from `f+1` to `m`. If `s ≤ m - n`, the walk ends at least that low. Otherwise flip every note after the first visit to `-s`: this pairs those queues with all queues having `m - s` twenties, `C(n+m, m-s)`.

## Writing The Solution

Read the input, call `turnedAway`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:jalebi-counter-change-turned-a-run]]

The time complexity is O(n + m) and the extra space is O(n + m).

Common mistake: using the formula `C(n+m, m-s)` also for levels that every queue reaches.

**Sum of a number over all cases = sum over d of the cases where it is at least d.**
