## Problem

**Turn the F-beta formula around, so that it gives the precision for a wanted score.**

```text
Input             Output
1                 0.600000
3                 0.428571
0.800 2.0 0.750   -1.000000
0.600 1.0 0.500
0.500 1.0 0.700
```

For recall 0.8, beta 2 and target 0.75 the top is 0.75 times 0.8, which is 0.6, and the bottom is 5 times 0.8 minus 4 times 0.75, which is 1. So the precision is 0.6.

## Understand The Problem

- Beta is squared in the formula, so beta 2 counts as 4.
- For a fixed recall the score rises when the precision rises, so there is at most one answer.
- A bottom of 0 or below means that no precision at all is enough.

> **Note:** The best possible score is the one at precision 1. If the target is above it, only a better recall can help.

## Coming Up With The Solution

### Example 1: a small search

Recall 0.5, beta 1, target 0.6. Then 0.6 times (P + 0.5) must equal 2 times P times 0.5, which is P. So 0.6 P + 0.3 = P, and 0.4 P = 0.3. The precision is 0.75. Check: 2 · 0.75 · 0.5 / 1.25 = 0.6.

**Why this example?** The target is higher than the recall, and still it can be reached.

### Brute force

Try a precision in the middle, see if the score is too low or too high, and halve the range. About 60 rounds for each question give the answer, but every question pays for all of them.

### Optimal

Multiply by the bottom: `T·β²·P + T·R = (1 + β²)·P·R`. Collect P on one side and divide: `P = T·R / ((1 + β²)·R − β²·T)`. Work this out for the whole array, dividing only where the bottom is above 0. Then turn everything above 1 into -1.

## Writing The Solution

Read the input, call `precision_needed`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(n).

Common mistake: Checking only for a result above 1. With a bottom below 0 the result is negative, which looks small enough but is no precision.

**Solve on paper first, then ask when the answer makes sense.**
