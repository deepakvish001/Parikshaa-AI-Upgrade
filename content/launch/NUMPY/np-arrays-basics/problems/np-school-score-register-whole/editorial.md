## Problem

**How do you turn float scores into whole marks by cutting off the fraction, including negative ones?**

```text
Input      Output
2          10 12 7
3          1.25
40 51 30   2 -2
2          -0.25
8 -9
```

The first scores are `10`, `12.75` and `7.5`. Cutting gives `10`, `12` and `7`, so `0.75` and `0.5` are lost, `1.25` in all. In the second case `-2.25` becomes `-2`, and `-2.25 - (-2)` is `-0.25`.

## Understand The Problem

- `q / 4` is exact in a `float64`, so no tiny errors appear.
- The total of the cut can be negative.

> **Note:** cutting is different from rounding down when the score is below zero.

## Coming Up With The Solution

### Example 1: two students below zero and above

Take scores `3.75`, `-3.75` and `0.5`. The cast gives `3`, `-3` and `0`. The differences are `0.75`, `-0.75` and `0.5`, so the total is `0.50`. Had we rounded down, the second mark would be `-4`, and rounding to nearest would turn the first into `4`.

**Why this example?** one positive, one negative and one half show all three rules side by side.

### Brute force

Loop over the quarters, take the whole part of the size with integer division and put the sign back. It works, but the sign handling is easy to get wrong.

### Optimal

The method `astype` returns a copy of the array with another dtype. From `float64` to `int64` it drops the fraction, which moves a value toward zero for both signs. That is exactly the school's rule, so one call is enough. The original array keeps its `float64` values, which the program needs to compute what was cut.

## Writing The Solution

Read the input, call `register_marks`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) per case and the extra space is O(n).

Common mistake: using `np.floor`, which sends `-2.25` to `-3`, or `np.rint`, which rounds `7.75` up to `8`. Both agree with the cast on many scores, so the difference hides easily.

**A cast to integer cuts toward zero; it does not round.**
