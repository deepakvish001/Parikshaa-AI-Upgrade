## Problem

**Find the sugar percent of the pot after `n` days of taking out `b` litres and pouring fresh sherbet.**

```text
Input             Output
4                 50.000000
10 5 20 80 40 1   45.000000
10 5 20 80 40 2   62.500000
10 5 20 80 40 3   30.000000
4 4 7 30 90 5
```

Half of a 10 litre pot is replaced each day. From 20 percent it goes to 50, then 45, then 62.5.

## Understand The Problem

- Each day is a weighted average: share `q = (v-b)/v` stays, share `p = b/v` is new.
- The fresh sweetness alternates, so day 1, 3, 5 use `c1`.
- `n` can be 10^18, so day-by-day work is impossible.

> **Note:** The pot does not settle at one value: it swings between an odd-day value and an even-day value.

## Coming Up With The Solution

### Example 1: a third of the pot each day

Take `v = 3`, `b = 1`, `x0 = 0`, `c1 = 90`, `c2 = 30`. Day 1 gives 30. Day 2 gives 30. Day 3 gives 50. Using two-day steps: `s = (q*90 + 30)/(1+q) = 54` and after one pair `54 + (4/9)*(0 - 54) = 30`.

**Why this example?** The same value 30 comes out from both ways, so the formula can be checked by hand.

### Brute force

Simulate each day. With `n` near 10^18 it would take thousands of years.

### Optimal

Join two days: `y = q^2 x + p(q c1 + c2)`. A value `s` that this step leaves unchanged satisfies `s = q^2 s + p(q c1 + c2)`, so `s = (q c1 + c2)/(1+q)`. Subtract: `y - s = q^2 (x - s)`. By induction, after `m` pairs `x = s + q^(2m)(x0 - s)`. When `n` is odd, apply one more day with `c1`. The power is one fast call, and the formula is stable since `1+q` is never small.

## Writing The Solution

Read the input, call `sweetness`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:maths-mess-pot-alternate-refil-run]]

The time complexity is O(log n) per question and the extra space is O(1).

Common mistake: stopping the simulation early because the value seems settled. With a tiny bucket it is still moving after a million days.

**For `x = q*x + c`, measure the distance from the fixed value: it simply shrinks by `q`.**
