## Problem

**Print all the codes made by choosing the case of every letter, in dictionary order.**

```text
Input   Output
a7      A7
        a7
```

`a` becomes capital or small and `7` stays, so there are two codes, `A7` first.

## Understand The Problem

- A digit gives one choice, a letter two.
- The case written in `s` is only a starting point; both cases are printed.
- With `k` letters there are exactly `2^k` codes.

> **Note:** Capitals have smaller character codes than small letters, so the capital must be tried first.

## Coming Up With The Solution

### Example 1: a code with one letter

For `4x`: the 4 is copied. At x, first put `X` and save `4X`. Remove it, put `x` and save `4x`.

**Why this example?** It shows a fixed position and a branching one.

### Brute force

Count from 0 to 2^k − 1, make each code from the bits, then sort. It works, but the recursion needs no sorting.

### Optimal

Walk the string with a path. At a digit, add it and go on. At a letter, add the capital and go on, then add the small letter and go on. Remove what you added on the way back. A path of full length is one code, and the codes appear in order.

## Writing The Solution

Read the input, call `badgeCases`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:classic-school-badge-letter-ca-run]]

The time complexity is O(2^k · n) and the extra space is O(n), not counting the output.

Common mistake: branching on digits too. Both branches are equal, so work doubles for nothing and 40 characters never finish.

**Branch only where there is a real choice.**
