## Problem

**Store every number as the nearest one of a tiny float format and give both the stored value and its bit code.**

```text
Input                Output
1                    1.250000000 -6.000000000 28.000000000 0.000000000 0.750000000
5 3 2                13 54 31 0 10
1.3 -5.9 100 0 0.7
```

Between 1 and 2 the format has only 1, 1.25, 1.5 and 1.75, so 1.3 becomes 1.25, while 100 lies far beyond the largest number, 28.

## Understand The Problem

- The gaps double at every power of two; below the first power they stay equal down to 0.
- Codes grow together with sizes, so the next larger size always has the next code.
- An even code is the same as an even fraction here, since `M` is at least 1.

> **Note:** More exponent bits reach further out and closer to 0; more fraction bits make the ticks denser. Five bits can do only one of them well.

## Coming Up With The Solution

### Example 1: E = 2, M = 1

The bias is 1. With e = 0 the sizes are 0 and 0.5; then 1, 1.5, 2, 3, 4 and 6. The number 2.5 is in the middle of 2 (code 4) and 3 (code 5), so it becomes 2. The number 0.2 becomes 0.

**Why this example?** All eight sizes fit on one line, and both rules for ties and small numbers can be seen.

### Brute force

List all sizes and search for the nearest one. With E = 8 and M = 10 the list has 262,144 sizes, and 30,000 searches through it never end in time.

### Optimal

`np.frexp` gives the exact power of two under each size. Raise it to 1 - bias where it is lower. The step is that power over `2^M`; the size divided by the step is an exact division by a power of two, so `np.rint` sees real halves. The code is the place of the exponent plus the count of steps, and a count that reaches the next power carries over. Hold code and value at the largest, then add the sign.

## Writing The Solution

Read the input, call `to_tiny`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(n).

Common mistake: Forgetting the numbers with e = 0. Then everything under the first power of two falls to 0.

**Find the step where the number lives, and the rest is rounding to a whole number.**
