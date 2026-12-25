## Problem

**Count the ways to thread n numbered beads into coloured strands and coloured rings of even length.**

```text
Input   Output
4 2 2   154
```

The only ring uses all 4 beads: 3 circles in 2 colours. Strands alone give 148 displays, and 148 + 6 = 154.

## Understand The Problem

- Every bead is in exactly one piece; a single bead is a strand.
- A strand of 2 or more beads has k!/2 forms, a ring has (k-1)!/2.
- `s` and `r` are numbers of colours.

> **Note:** The beads are numbered, so series with `x^k / k!` fit.

## Coming Up With The Solution

### Example 1: 5 beads with one colour for each sort

Strands alone give 206 displays for 5 beads. With a ring of 4 beads there are 5 choices for the bead left over and 3 circles, so 15 more. The total is 221.

**Why this example?** It shows that a ring of 5 beads must not be counted.

### Brute force

Choose the piece that holds bead 1 and count the rest again. That is n² / 2 steps, far too slow for 10^6 beads.

### Optimal

Strands give S = s(x + x²/(2(1 - x))), rings give R with R' = r x³ / (2(1 - x²)). All displays together have the series G = exp(S + R). So G' = G (S + R)'. Multiply by (1 - x)²(1 + x): both sides are now G and G' times small polynomials. The coefficient of x^m gives the answer for m + 1 beads from the five answers before it. With factorials inside, only s/2 and r/2 need an inverse.

## Writing The Solution

Read the input, call `countDisplays`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:strands-and-even-rings-run]]

The time complexity is O(n) and the extra space is O(n).

Common mistake: computing s/2 with integer division. Use the inverse of 2 modulo the prime.

**Never compute an exponential when its logarithm has a simple derivative.**
