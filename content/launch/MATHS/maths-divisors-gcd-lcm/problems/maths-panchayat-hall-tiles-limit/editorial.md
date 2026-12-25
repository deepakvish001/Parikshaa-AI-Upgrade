## Problem

**Find the largest square side, at most m, that divides both a and b, and count the tiles.**

```text
Input      Output
72 108 6   6 216
```

For a floor of 72 by 108, the common sides are the divisors of 36. The largest one not above 6 is 6, which needs 12 by 18, that is 216 tiles.

## Understand The Problem

- A tile side fits only if it divides both lengths.
- A longer side always means fewer tiles.
- The maker's limit `m` can be smaller or larger than the floor.

> **Note:** The number of tiles can reach 10^12, so multiply in 64 bits.

## Coming Up With The Solution

### Example 1: a limit that is not a divisor

Take a floor of 40 by 60 with limit 15. The greatest common divisor is 20, and its divisors are 1, 2, 4, 5, 10 and 20. The limit 15 is not one of them, so the best side is 10. It needs 4 by 6, that is 24 tiles.

**Why this example?** It shows that the smaller of the gcd and the limit is not always a usable side.

### Brute force

Try each side from the limit downwards. That is up to a million checks; it passes here, but it does not use the structure of the problem.

### Optimal

Euclid gives `g`, the greatest common divisor, by repeating `(x, y)` to `(y, x % y)`. A number divides both `a` and `b` exactly when it divides `g`: it divides every remainder on the way, and `g` itself is built from those steps. So only divisors of `g` matter. Walk `d` while `d * d <= g`, and for each divisor test both `d` and `g / d` against the limit. Keep the largest that fits, then the answer is `(a / side) * (b / side)` tiles. This takes about a thousand steps.

## Writing The Solution

Read the input, call `fewestTiles`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:maths-panchayat-hall-tiles-lim-run]]

The time complexity is O(log min(a, b) + sqrt g) and the extra space is O(1).

Common mistake: using the smaller of `g` and `m` as the side, which may not divide the floor at all.

**Common divisors of two numbers are the divisors of their gcd.**
