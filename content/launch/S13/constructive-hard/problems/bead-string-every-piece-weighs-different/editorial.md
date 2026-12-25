## Problem

**Choose n weights from a narrow range so that all pieces of the string weigh different.**

```text
Input   Output
4 12    17 19 16 13
```

The marks are 0, 17, 36, 52, 65. Their ten differences are all different, so all ten pieces can be told apart.

## Understand The Problem

- A piece is two marks: the place before its first bead and the place after its last bead.
- The range has about `2n` values, while there are about `n * n / 2` pieces.

> **Note:** Two pieces may share beads. They still need different weights.

## Coming Up With The Solution

### Example 1: three beads with p = 5

Let the step be 9. The squares modulo 5 are 0, 1, 4, 4. The marks are 0, 10, 22, 31, and the beads are 10, 12, 9. The pieces weigh 10, 12, 9, 22, 21, 31.

**Why this example?** The marks grow by about 9 each time, and the small shifts keep pieces of equal length apart.

### Brute force

Take the lightest bead that fits and go back when stuck. For a few hundred beads the range has no free weight left, and going back explodes.

### Optimal

Let `p` be the first prime above `n`, and `mark(k) = s * k + (k * k mod p)` with `s = b + p - 1`, which is at least `2p`. The shifts differ by less than `p`, so a difference of two marks tells `d = j - i`. For the same `d`, the change of the square is `2 * i * d + d * d` modulo `p`. As `p` is an odd prime and `d < p`, it tells `i`. So no two pieces are equal. A bead is `s` plus a change between `-(p - 1)` and `p - 1`, so it lies between `b` and `b + 2p - 2`. For every `n` up to 1500 this is at most `b + 2n + 70`.

## Writing The Solution

Read the input, call `stringBeads`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:bead-string-every-piece-weighs-run]]

The time complexity is O(n + sqrt(n) · gap between primes) and the extra space is O(n).

Common mistake: using `n + 1` without checking that it is a prime. For 8 or 9 two pieces can become equal.

**For contiguous sums, build the prefix sums first and read the array from them.**
