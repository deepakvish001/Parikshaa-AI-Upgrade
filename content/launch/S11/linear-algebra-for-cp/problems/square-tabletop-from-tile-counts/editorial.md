## Problem

**Count the non-empty groups of jigs whose product is a perfect square.**

```text
Input     Output
3         1
6 10 15
```

Each of 6, 10 and 15 alone or in pairs leaves some prime an odd number of times. All three give 900, a square.

## Understand The Problem

- A group is a set of jig numbers, so equal values are counted apart.
- A product is a square when every prime appears an even number of times.
- The empty group is not counted.

> **Note:** The numbers reach `10^15`, so trial division up to the square root of each one is too slow.

## Coming Up With The Solution

### Example 1: two large shared factors

Let the jigs be `p·q`, `q·r` and `p·r` for three large primes. Gcd of the first two gives `q`, which splits them into `p`, `q`, `r`. The three rows are (1,1,0), (0,1,1), (1,0,1), with rank 2, so one group works.

**Why this example?** Gcd finds the shared factors without ever factorising anything alone.

### Brute force

Multiply every group and test for a square. That is `2^100` groups.

### Optimal

Keep a list of pairwise coprime numbers. To add `x`, compare it with each one; if they share `g > 1`, remove that one and put `g`, `b / g` and `x / g` back in the queue. The total product shrinks, so it ends. Every `a[i]` is then a product of powers of base numbers. Base numbers share no primes, so the product is a square exactly when every non-square base number has an even exponent. A base number that is itself a square may have any exponent. Write the parities as bit rows, find the rank `r` over XOR, and the number of valid groups is `2^(n-r) - 1`.

## Writing The Solution

Read the input, call `squareSelections`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:square-tabletop-from-tile-coun-run]]

The time complexity is O(B^2 · log V), B base numbers and the extra space is O(B + n).

Common mistake: treating a leftover after small primes as a prime. Two such leftovers can share a large factor.

**For parity questions a coprime base is as good as the primes.**
