## Problem

**Add the cubes of the numbers from l to r that are not multiples of d.**

```text
Input    Output
4        532
3 7 3    152
2 6 2    1800
5 9 5    2413
4 10 4
```

In the first question stalls 3 and 6 are closed. The open stalls 4, 5 and 7 hold 64, 125 and 343 sweets, 532 in all.

## Understand The Problem

- Stall `k` holds `k*k*k` sweets.
- A stall is closed when `k` divides by `d` with no remainder.
- Both `l` and `r` are included.

> **Note:** The largest total is about 2.5 * 10^15, so use 64-bit numbers.

## Coming Up With The Solution

### Example 1: every third stall closed

Take l = 2, r = 8, d = 3. All cubes from 1 to 8 give 36 * 36 = 1296. The closed stalls 3 and 6 are 27 * (1 + 8) = 243. So up to 8 the open sum is 1053. Below 2 the open sum is 1. The answer is 1052.

**Why this example?** It shows the closed sum taken out as d^3 times a small sum of cubes.

### Brute force

Loop from l to r and add the open cubes. With 10^5 questions over 10^4 stalls each, this is about 10^9 steps.

### Optimal

Write C(x) = (x(x+1)/2)^2 for the sum of the first x cubes. The closed stalls up to x are d, 2d, ..., d*(x//d). Each cube (d*i)^3 equals d^3 * i^3, so their sum is d^3 * C(x//d). Take it away from C(x) and you have the open sum up to x. A range is the open sum up to r minus the open sum up to l-1. Each question takes a few operations.

## Writing The Solution

Read the input, call `openSweets`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:maths-open-stalls-cube-boxes-run]]

The time complexity is O(t) and the extra space is O(1).

Common mistake: subtracting the sum up to l, which drops stall l itself. Also, `d*d*d` can pass 2^31.

**Multiples of d are d times the numbers 1, 2, 3, so their powers factor out.**
