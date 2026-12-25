## Problem

**Find the longest length at which at least `k` equal strips can be cut.**

```text
Input    Output
3 5 1    3.000000000
11 7 7
```

At length 3 the three rolls give 3, 2 and 2 strips. Just above 3 they give only 4, which is less than 5.

## Understand The Problem

- `rolls[i]` is one piece of tape; strips cannot join two rolls.
- `w` is lost only between two strips of the same roll.
- The answer may be a fraction, or `0`.

> **Note:** A small error is accepted, so we do not need the exact fraction.

## Coming Up With The Solution

### Example 1: two rolls with a fractional answer

Take rolls 10 and 4, k = 3 and w = 1. At L = 3 the rolls give 2 and 1 strips, so 3 works. At L = 4 they give 2 and 1 strips too, because (10 + 1) / 5 is 2 and (4 + 1) / 5 is 1. At L = 4.5 roll 10 gives 2 and roll 4 gives none. So the answer is 4.

**Why this example?** It shows that the count stays flat for a while and then drops. We want the last length before the drop below k.

### Brute force

At the best length some roll is used up exactly with j strips, so L is (a + w) / j − w. Trying every roll and every j up to k is far too slow when k is near 10^9.

### Optimal

A roll of length a holds m strips when m(L + w) ≤ a + w, so m is the whole part of (a + w) / (L + w). This never grows when L grows. So the question "do we get k strips?" is true up to the answer and false after it. Keep low (works) and high (does not), test the middle, and repeat 100 times. A fixed number of rounds avoids an endless loop with decimals.

## Writing The Solution

Read the input, call `longestStrip`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:tape-strips-with-wasted-cuts-run]]

The time complexity is O(n · 100) and the extra space is O(n).

Common mistake: stopping when `high - low` is below `0.001`, or using a running count in 32 bits, which overflows.

**When the check is monotone, bisect on a real number for a fixed number of rounds.**
