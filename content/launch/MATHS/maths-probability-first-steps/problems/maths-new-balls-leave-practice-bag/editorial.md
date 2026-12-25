## Problem

**Find the chance of exactly s new balls after k draws, when only old balls go back.**

```text
Input     Output
3 1 3 1   147888053
```

With 3 balls, 1 new and 3 draws, you miss the new ball only by drawing an old one three times: `(2/3)^3 = 8/27`. So the chance is `19/27`, printed as `147888053`.

## Understand The Problem

- The bag shrinks only when a new ball comes out.
- The chances of the next draw depend only on how many new balls are already out.
- The answer is a fraction written modulo `998244353`.

> **Note:** The two easy formulas, always putting back and never putting back, both fail here.

## Coming Up With The Solution

### Example 1: two new balls, two draws

Take 4 balls, 2 new, and 2 draws, and ask for exactly 1. New then old: `2/4` then, with 3 balls left of which 2 are old, `2/3`. That is `1/3`. Old then new: `2/4` then `2/4`, which is `1/4`. Total `7/12`.

**Why this example?** The two orders have different chances, because only one of them shrinks the bag early.

### Brute force

Follow every sequence of new and old draws and add the good ones. There are up to `2^2000` sequences, so it works only for tiny `k`.

### Optimal

Let `dp[x]` be the chance that `x` new balls are out. With `x` out, the bag has `n - x` balls, `r - x` new. A new ball moves to `x + 1`, an old one stays. Update `x` from high to low, and compute the `s + 1` inverses once.

## Writing The Solution

Read the input, call `newBallChance`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:maths-new-balls-leave-practice-run]]

The time complexity is O(k · s + s log M) and the extra space is O(s).

Common mistake: dividing by `n` every time, or shrinking the bag after an old ball too.

**Remember only what changes the next draw; here it is the number of new balls gone.**
