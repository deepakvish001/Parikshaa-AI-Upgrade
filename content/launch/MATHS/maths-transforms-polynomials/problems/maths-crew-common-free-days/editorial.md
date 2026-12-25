## Problem

**Count crews of `k` actors with a senior, grouped by the number of days they are all free.**

```text
Input   Output
3 3 2   0 0 2 0
7 3 6
1 0 0
```

The one senior joins one of the two juniors, and each pair shares exactly two days.

## Understand The Problem

- Bit `j` of `free[i]` says whether actor `i` is free on day `j`.
- The common days of a crew are the AND of its numbers.
- A crew with no senior is not counted.

> **Note:** Sum over supersets of S means adding the values of all masks that contain S. Its inverse removes them again, one bit at a time.

## Coming Up With The Solution

### Example 1: two days and crews of two

Take numbers 3, 1 and 1, the first a senior, and k = 2. The set with day 0 has 3 actors and 2 juniors, so 3 - 1 = 2 crews contain it. The set with both days has 1 actor, so none. So 2 crews have exactly day 0.

**Why this example?** It shows the step from at least to exactly on the smallest case.

### Brute force

Try every group of k actors. With 100000 actors there are far too many groups to list.

### Optimal

Count for every day set S the actors and juniors free on all of S by a superset transform. Then `C(c,k) - C(j,k)` crews with a senior are free on all of S. A crew with common set T was counted for every S inside T, so the inverse transform leaves only the exact sets. Add them by size.

## Writing The Solution

Read the input, call `crewCounts`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:maths-crew-common-free-days-run]]

The time complexity is O(n + m · 2^m) and the extra space is O(2^m).

Common mistake: choosing one senior first and then k - 1 others, which counts a crew once per senior.

**Count "at least" sets first, where choosing is easy, then invert to "exactly".**
