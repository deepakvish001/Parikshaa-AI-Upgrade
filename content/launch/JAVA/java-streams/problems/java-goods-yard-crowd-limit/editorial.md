## Problem

**At which change does the platform first hold more than `cap` people, and what was the highest count until then?**

```text
Input        Output
5 10         4 11
4 -9 8 3 5
```

The counts are 4, then 0 because 9 cannot leave when only 4 are there, then 8, then 11. The last one passes the limit of 10.

## Understand The Problem

- The count is clamped at zero after every change, not only at the end.
- Crowded means strictly more than `cap`.

> **Note:** counts reach about 7 * 10^13, so they need `long`.

## Coming Up With The Solution

### Example 1: a fall below zero

Take `cap = 6` and the changes `-3 5 -1 4`. The count goes 0, 5, 4, 8. At change 4 it is 8, more than 6, and the highest count so far is also 8. A plain sum would give -3, 2, 1, 5 and would never report a crowd.

**Why this example?** one clamp early in the day changes every count after it.

### Brute force

For each position, run `IntStream.rangeClosed(0, i)` and reduce the changes from the start. It looks short, but 70000 positions cost about 2.4 billion steps.

### Optimal

The count after change `i` needs only the count before it, so keep it in a variable. Keep the highest count in a second one. Add, clamp with `Math.max(0, ...)`, update the highest, and `return` as soon as the count passes `cap`. A stream has no clean way to carry this state and also stop early in Java 17, so a loop is the better tool. One pass is enough.

## Writing The Solution

Read the input, call `firstCrowded`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n) and the extra space is O(1).

Common mistake: clamping only the final answer, or storing the count in an `int`.

**Running state plus early exit is a job for a loop.**
