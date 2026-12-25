## Problem

**Pick planks in arrival order, each at least d longer than the last, as many as possible.**

```text
Input          Output
6 3            3
5 2 6 8 5 11
```

With d = 3 the planks 2, 5, 8 work, and so do 2, 8, 11. A fourth plank never fits.

## Understand The Problem

- The order of arrival cannot change.
- The step between picked neighbours must be `d` or more.
- Only the number of planks is printed.

> **Note:** When `d` is 1 this asks for strictly rising lengths.

## Coming Up With The Solution

### Example 1: a plank that must not replace

Take d = 4 and planks 1, 9, 3, 6. After 1 and 9 the ends are 1 and 9. Plank 3 can follow nothing, and 1 is a smaller start, so nothing changes. Plank 6 follows 1 and ends a chain of 2 at 6, which replaces 9.

**Why this example?** It shows that a stored end changes only when the new plank is smaller.

### Brute force

Compare every plank with all earlier ones. At 100000 planks that is about 5 billion checks, too slow.

### Optimal

For each size, only the smallest last length matters. Those values rise with the size. So a new plank `x` follows exactly the sizes whose end is at most `x - d`. Binary search counts them. The plank then makes a chain one bigger; keep it if it ends lower than the stored one.

## Writing The Solution

Read the input, call `longestRun`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:longest-plank-run-with-minimum-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: overwriting the stored end without comparing. With `d` larger than 1 the new plank can be longer than it.

**Store the best end for each length, and search among them.**
