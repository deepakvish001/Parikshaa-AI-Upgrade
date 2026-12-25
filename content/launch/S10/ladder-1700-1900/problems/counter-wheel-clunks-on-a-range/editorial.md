## Problem

**Count the readings in `[L, R]` whose addition with `K` has exactly `c` carries.**

```text
Input         Output
1             280
13 420 70 1
```

`K = 70` has a `0` in the last place, so wheel 0 never carries. Wheel 1 carries when the tens digit is at least 3, which happens in 70 of every 100 readings below 400.

## Understand The Problem

- A clunk is one carry of the sum `x + K`, on any wheel.
- A carry can cause another carry on the next wheel, for example `95 + 5`.
- `L`, `R` and `K` go up to `10^18`, so we cannot visit readings one by one.

> **Note:** The wheels above the digits of the limit hold `0`, but `K` may still have digits there, and a carry can run through its nines.

## Coming Up With The Solution

### Example 1: two wheels only

Take the limit 23 and `K = 8`, and ask for one carry. Wheel 0 carries when the digit of `x` is at least 2. Wheel 1 then holds the tens digit plus 1, which never reaches 10. So we count readings up to 23 whose last digit is 2 to 9: 2 to 9, and 12 to 19, and 22, 23. That is 18.

**Why this example?** The limit ends in 3, so the last wheel is sometimes above the limit's digit, and the tens digit decides whether that matters.

### Brute force

Add `K` to every reading in the range and count carries. With a range of `10^18` readings this never ends.

### Optimal

Let `f(N)` be the count for `0..N`; the answer is `f(R) − f(L − 1)`. Choose the digits of `x` from the right, because carries move from right to left. The state is the carry, the number of carries so far, and one flag: is the lower part of `x` larger than the lower part of `N`? A digit larger than the digit of `N` sets the flag, a smaller one clears it, and an equal one keeps it. At the end take the states with the flag off and `c` carries. There are at most 19 wheels, 80 states and 10 digits, so each question is very fast.

## Writing The Solution

Read the input, call `countReadings`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:counter-wheel-clunks-on-a-rang-run]]

The time complexity is O(q · 19 · 19 · 10) and the extra space is O(19).

Common mistake: going from the left and forgetting that the carry of a position is not known yet.

**When a condition depends on carries, run the digit DP from the low end and keep a "larger than the limit" flag.**
