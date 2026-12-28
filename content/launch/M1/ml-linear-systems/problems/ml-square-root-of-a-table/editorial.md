## Problem

**Split a symmetric table into a lower table times its own transpose, or name the row where that breaks.**

```text
Input   Output
2       root
2       2.000000 0.000000
4 2     1.000000 2.000000
2 5     1.500000 2.000000
10 13   stuck 1
2
1 2
2 1
1 1
```

The first table has the root with rows 2, 0 and 1, 2. In the second, 1 - 4 = -3 is left for row 1, and no real number has that square.

## Understand The Problem

- `L` has one more rule than the L of an LU split: its diagonal is positive, not 1.
- The stuck row depends only on the rows up to it.
- `b` matters only when there is a root.

> **Note:** The same root turns plain random numbers into random numbers that move together, which is how such noise is made on a computer.

## Coming Up With The Solution

### Example 1: two noisy microphones

S has the rows 9, 6 and 6, 13. The first number is 3, since 3 · 3 = 9. Below it stands 6 / 3 = 2. For the last one, 13 - 4 = 9 is left, so it is 3. With 3 in place of 13, the rest would be 3 - 4 = -1: stuck at row 1.

**Why this example?** One changed number on the diagonal turns a good table into an impossible one, though 3 itself is positive.

### Brute force

Clear the table in exact fractions and solve apart from that. It is right, but the fractions grow and a table of 200 rows takes far too long.

### Optimal

Go column by column. From column k of `S`, take off what the earlier columns explain. The top number left is the square of the diagonal: if it is too small, stop. Otherwise divide the column by its root. Then solve with L from the top and with its transpose from the bottom.

## Writing The Solution

Read the input, call `root_and_mix`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(n^3) and the extra space is O(n^2).

Common mistake: Checking only that the diagonal of `S` is positive. The number left after the earlier columns decides, not the first one.

**Try to take the root: if it works to the end, the table is a real one.**
