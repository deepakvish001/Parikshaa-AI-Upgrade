## Problem

**Find the drops of each ink that make every sensor read its target, without losing digits on the way.**

```text
Input   Output
1       2.000000 3.000000
2
0 2
4 1
6 11
```

Sensor 0 does not see ink 0, so its row cannot remove ink 0. Swapped, the first row says 4 drops of x plus y is 11, and the second says 2y is 6. So y is 3 and x is 2.

## Understand The Problem

- Each row of `A` with its `b` is one equation, and the order of the equations does not matter.
- The answer keeps the order of the inks, because only rows change places.
- A number like `1e-20` is not zero, yet it is a terrible divisor.

> **Note:** A float keeps about 16 digits. Add 1 to a number of size 1e20 and the 1 is gone.

## Coming Up With The Solution

### Example 1: two inks, a tiny number

Take the rows 1e-20, 1 with target 1 and 1, 1 with target 3. Without a swap the second row becomes -1e20 and target -1e20, so y is 1 and then x is 0. With the swap y is 1 and x is 2, which is right.

**Why this example?** The same sum is done twice, and only the order of the rows is different.

### Brute force

Exact fractions never lose a digit, but the fractions grow longer at every step. At 150 inks they are far too slow.

### Optimal

For each column, find the largest size from the diagonal down. Swap that row up together with its target, and take the right multiple of it off all rows below in one array step. Then solve the triangle from the last row up.

## Writing The Solution

Read the input, call `ink_amounts`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n^3) and the extra space is O(n^2).

Common mistake: Swapping only when the divisor is exactly zero. The program runs, prints no warning, and the answer is wrong.

**Choose the largest divisor, not just one that works.**
