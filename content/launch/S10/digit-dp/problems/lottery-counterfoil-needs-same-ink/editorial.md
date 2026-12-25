## Problem

**Count the x from 1 to n for which x and k times x need the same ink.**

```text
Input                 Output
80 7                  5
6 2 5 5 4 5 6 3 7 6
```

With `k = 7` only the tickets 23, 25, 53, 59 and 68 need as much ink as their counterfoils, so the answer is 5.

## Understand The Problem

- `w[d]` is the ink of one printed digit `d`.
- The counterfoil may be up to two digits longer than the ticket.
- Zeros inside a number are printed. Leading zeros are not.

> **Note:** The digits of `k * x` come out from the ones side, so the digits of x must be chosen in that order too.

## Coming Up With The Solution

### Example 1: a tiny multiplication

Take x = 47 and k = 3. First 3 · 7 = 21: write 1, carry 2. Then 3 · 4 + 2 = 14: write 4, carry 1. x ends here, so the carry prints 1. The counterfoil is 141.

**Why this example?** It shows both the carry between digits and the extra digit after the top of x.

### Brute force

Test every ticket. With n near 10^18 that would take billions of years.

### Optimal

Choose the digits of x from the ones side. Keep the carry, which is below k, the ink difference, which stays within about 200, and a flag saying that the chosen ending is larger than the ending of n. A new higher digit decides the flag unless it equals the digit of n. To close a number, take a non-zero top digit and add the ink of the leftover carry. If the number is as long as n, the flag must be off.

## Writing The Solution

Read the input, call `countSameInk`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:lottery-counterfoil-needs-same-run]]

The time complexity is O(L² · k · 100), L is the number of digits of n and the extra space is O(L · k · 10).

Common mistake: padding x with zeros up to the length of n. Those zeros would use ink that is never printed.

**Multiplication fixes the direction of a digit DP: start from the ones side.**
