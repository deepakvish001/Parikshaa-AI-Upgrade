## Problem

**For two starting positions, find how long the two stretches can be turned into each other by adding one fixed number to every digit.**

```text
Input      Output
8 4        3
89015634   2
1 2        6
1 5        1
3 3
4 8
```

In `89015634` the differences of neighbours are `1,1,1,4,1,7,1`. From positions 1 and 2 they read `1,1,1` and `1,1,4`: two are equal, so the answer is 3 digits.

## Understand The Problem

- The number `k` is the same for the whole stretch.
- Sums wrap around: after 9 comes 0.
- A stretch must not run past the end of `s`.

> **Note:** One digit always matches one digit, so no answer is 0.

## Coming Up With The Solution

### Example 1: a short string with a wrap

Take `789012` and the starts 1 and 4. The differences are `1,1,1,1,1`. Both starts read `1,1`, then the second one ends. So the answer is 3, the stretches `789` and `012` with `k = 3`.

**Why this example?** The wrap from 9 to 0 gives a difference of 1 like every other step, once it is taken modulo 10.

### Brute force

Fix `k` from the first pair of digits and walk both stretches. One question can take 100000 steps, and there are 50000 questions.

### Optimal

Adding `k` to two neighbours does not change their difference modulo 10. So two stretches match exactly when their difference lists are equal, and a stretch of `L` digits has `L - 1` differences. Build the difference list once and hash its prefixes. For each question binary search the longest length whose two hashes agree, limited by the later start, and add 1. Use a large prime modulus and a random base.

## Writing The Solution

Read the input, call `longestSame`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:faulty-keypad-same-presses-str-run]]

The time complexity is O((n + q) log n) and the extra space is O(n).

Common mistake: hashing modulo 2^64 by overflow. A string whose differences follow the Thue-Morse pattern makes different stretches look equal.

**When a whole block may be shifted by one number, compare its differences.**
