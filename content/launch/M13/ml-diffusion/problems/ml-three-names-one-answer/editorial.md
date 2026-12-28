## Problem

**Given the spoiled photo, the share and one of noise, clean photo or velocity, find the other two.**

```text
Input    Output
1        1.000000 -1.000000
2 2      2.000000 0.000000
0 0.36   -1.000000 -0.600000
1 -1     0.000000 1.000000
2 -0.8   1.000000 3.000000
1 0.64   -0.600000 -1.000000
1 3
0.8 3
```

Photo 1 has the weights 0.6 and 0.8. Taking the noise part 0.8 from 2 leaves 1.2, and 1.2 / 0.6 is the clean value 2.

## Understand The Problem

- Each photo has its own share and its own kind.
- The given kind is returned unchanged.
- At the ends the unknown photo or noise is 0 by the rule, and the velocity follows from it.

> **Note:** This is why some models learn the velocity: it can be turned back at every share, even at 0.

## Coming Up With The Solution

### Example 1: velocity given

Share 0.36, x is 2 and the velocity -1. Clean: 0.6 * 2 - 0.8 * (-1) = 2. Noise: 0.8 * 2 + 0.6 * (-1) = 1. Check: 0.6 * 2 + 0.8 * 1 = 2, which is x.

**Why this example?** It is the first pixel of sample 1 seen from the other side, so the same three numbers must come out.

### Brute force

One number at a time with an `if` for each kind is right, but slow in Python for real photos.

### Optimal

Put the share and kind in a column shape. In $a x - b v$ the noise parts cancel and $a \cdot a + b \cdot b = 1$ leaves the clean photo; $b x + a v$ leaves the noise in the same way. For the other two kinds divide by `a` or `b`, with 1 in its place where the rule applies.

## Writing The Solution

Read the input, call `all_three`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(N D) and the extra space is O(N D).

Common mistake: Putting a small floor under the fraction. It hides the crash and returns numbers in the thousands.

**Two equations and two unknowns: only the ends can lose something.**
