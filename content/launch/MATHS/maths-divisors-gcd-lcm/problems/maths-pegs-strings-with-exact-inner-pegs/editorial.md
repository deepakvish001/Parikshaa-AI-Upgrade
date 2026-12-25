## Problem

**Count the strings that pass over exactly k pegs.**

```text
Input   Output
4 4 0   200
```

With W = H = 4 and k = 0 there are 40 short flat strings and 160 slanted ones, so 200.

## Understand The Problem

- The pegs are the whole number points of a rectangle.
- A string has two different ends and no direction.
- The answer is taken modulo 1000000007.

> **Note:** A step (dx, dy) passes over gcd(dx, dy) - 1 pegs.

## Coming Up With The Solution

### Example 1: a 2 by 1 ground

With W = 2, H = 1 and k = 1, only the two flat strings of length 2 work, one on each row. A slanted step of 2 and 1 has gcd 1. So the answer is 2.

**Why this example?** A long slanted string can still pass over no peg.

### Brute force

Try every pair of pegs. A million by million ground has 10^12 pegs, which is impossible.

### Optimal

We need gcd exactly g = k + 1. Upright and flat strings are counted directly. For slanted ones let dx = g·a and dy = g·b with a, b coprime; each fits (W+1-dx)(H+1-dy) places, in two slants. The Möbius sign over common divisors d of a and b keeps only coprime pairs. For a fixed d the sum splits into an across series times an up series, each given by a formula. A sieve gives all signs.

## Writing The Solution

Read the input, call `countStrings`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:maths-pegs-strings-with-exact-run]]

The time complexity is O(min(W, H) log log) and the extra space is O(min(W, H)).

Common mistake: forgetting the second slant, so half the slanted strings are missed.

**"gcd equals g" becomes "divide by g, then count coprime pairs with a signed sum".**
