## Problem

**Count note sequences of length L with coprime neighbours that use no banned note.**

```text
Input   Output
3 3 0   17
```

With notes 1, 2, 3 the middle note has 3, 2 or 2 choices on each side, so 9 + 4 + 4 = 17 melodies.

## Understand The Problem

- Only neighbours must be coprime, so far apart notes may share factors.
- A banned note never appears.
- Melodies are counted as sequences.

> **Note:** The answer is taken modulo 1000000007.

## Coming Up With The Solution

### Example 1: one step of the table

Take m = 4 with all ways equal to 1. V[1] = 4, V[2] = 2, V[3] = 1. For note 4 only d = 1 and d = 2 have a non zero mu, so it gets 4 - 2 = 2 (notes 1 and 3). Note 3 gets 4 - 1 = 3.

**Why this example?** It shows that 4 itself gets no term because it holds a square.

### Brute force

Try each pair of notes at each step. With m = 50000 and L = 20 this is about 5 · 10^10 gcds.

### Optimal

Keep ways[x], melodies ending at x. The next table is new[x] = sum of ways[y] with gcd(x, y) = 1. The indicator of gcd 1 is the sum of mu(d) over common divisors d. Swapping the sums, first compute V[d] over multiples of d, then add mu(d) V[d] to every multiple of d. Set banned notes to zero after each step.

## Writing The Solution

Read the input, call `countMelodies`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:flute-melodies-with-coprime-ne-run]]

The time complexity is O(L · m log m) and the extra space is O(m).

Common mistake: Letting banned notes back in after the first step, or forgetting that mu is zero for numbers with a square.

**A coprime transition is two divisor sweeps, not a matrix of size m.**
