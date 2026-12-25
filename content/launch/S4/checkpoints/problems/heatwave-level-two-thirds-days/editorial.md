## Problem

**Find the largest level for which some stretch of at least k days has two thirds of its days at that level or more.**

```text
Input                  Output
7 4                    38
31 40 38 25 39 41 22
```

At 38, days 2 to 6 have four hot days out of five. At 39 no stretch of 4 or more days has two thirds hot, so the answer is 38.

## Understand The Problem

- A day is hot at level `v` when its temperature is `v` or more.
- Two thirds means `3 · hot ≥ 2 · length`.
- The stretch may be longer than `k`.

> **Note:** Lowering the level never turns a hot day cold, so the answers for `v` are yes, yes, yes, then no, no.

## Coming Up With The Solution

### Example 1: five days

Take temperatures 8, 3, 8, 8, 2 with k = 4 and v = 8. The weights are +1, -2, +1, +1, -2. Days 1 to 4 sum to 1, which is not negative, so level 8 works.

**Why this example?** It shows how the share rule turns into a simple sum.

### Brute force

Look at every stretch of at least k days and find its best level. With 100000 days there are about 5 billion stretches.

### Optimal

Binary search `v`. For one `v`, give a day `+1` if it is hot and `-2` if not. A stretch is good when its sum is `≥ 0`, which is `P[j] ≥ P[i]` for prefix sums. Move `j` forward and keep the smallest `P[i]` with `i ≤ j - k`. If `P[j]` is at least that, the level works.

## Writing The Solution

Read the input, call `heatLevel`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:heatwave-level-two-thirds-days-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: checking only stretches of exactly `k` days. A stretch of `k + 1` or more can pass when no shorter one does.

**A share of at least two thirds becomes a sum of at least zero with weights +1 and -2.**
