## Problem

**Count the necklaces with 1 to a red and 1 to b blue beads, where turned copies are the same.**

```text
Input   Output
3 4     24
```

For 2 red and 4 blue beads there are 3 necklaces: the red beads are 1, 2 or 3 places apart. For 3 red and 4 blue there are C(7, 3) / 7 = 5. All pairs give 24.

## Understand The Problem

- Turning gives the same necklace, flipping does not.
- At least one bead of each colour is there.
- Dividing means multiplying by an inverse, because the modulus is a prime.

> **Note:** Averaging over the turns gives `1/(r+s) · Σ φ(g) · C((r+s)/g, r/g)` over the common divisors g of r and s.

## Coming Up With The Solution

### Example 1: two red and two blue

Take r = 2 and s = 2. Divisor 1 gives C(4, 2) = 6. Divisor 2 gives φ(2) · C(2, 1) = 2. The average is 8 / 4 = 2 necklaces: red-red-blue-blue and red-blue-red-blue.

**Why this example?** It is the smallest case where a divisor above 1 changes the count.

### Brute force

Even with this formula, going through all pairs is 2.5 · 10^11 steps.

### Optimal

Take g outside: r = g·x and s = g·y, with x ≤ a / g and y ≤ b / g. One term is `φ(g)/g · C(x+y, x)/(x+y)`. Rewrite `C(x+y, x)/(x+y)` as `C(x+y-1, y)/x`. For fixed x its sum over y from 0 is the single binomial `C(x + b/g, x)/x`. Take away the term y = 0, which is `1/x`. The pairs (g, x) are about a · ln a.

## Writing The Solution

Read the input, call `countNecklaces`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:two-colour-necklace-catalogue-run]]

The time complexity is O(a + b + a · log min(a, b)) and the extra space is O(a + b).

Common mistake: keeping the term y = 0, which counts necklaces with no blue bead.

**Swap the sums first; then look for a sum that closes.**
