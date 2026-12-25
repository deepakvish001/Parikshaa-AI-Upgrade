## Problem

**Count the wheels where neighbours differ and every alloy is used, counting turned copies once.**

```text
Input   Output
6 3     11
```

For sample 1 the ring of 6 has 60 colourings with all 3 alloys. Six of them repeat after 3 steps, and the average over the 6 turns is 11.

## Understand The Problem

- A turn gives the same wheel, a mirror image does not.
- The last bell is a neighbour of the first.
- `k` can be larger than `n`, and then the answer is 0.

> **Note:** The number `n` is below the modulus, so it has an inverse.

## Coming Up With The Solution

### Example 1: a small wheel

Take 4 bells and 3 alloys. A ring of 4 has 18 colourings with 3 alloys available, and 12 of them use all three. The turns by 0 keeps 12, the turns by 1 and 3 keep none, and the turn by 2 keeps the ones that repeat after 2 bells, which use at most two alloys, so none. The answer is 12 / 4 = 3.

**Why this example?** It shows that each turn keeps a different set of colourings.

### Brute force

List all colourings and keep one of each set of turned copies. With n near a billion this is impossible.

### Optimal

A turn by `s` steps keeps exactly the colourings that repeat every gcd(s, n) bells, and these are the colourings of a ring of that length. A ring of L bells with j alloys available has (j−1)^L + (−1)^L (j−1) good colourings. Inclusion-exclusion over j keeps those with all k alloys. Exactly phi(n/L) turns have length L. Add over all divisors and divide by n.

## Writing The Solution

Read the input, call `countWheels`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:chime-wheel-alloys-turned-alik-run]]

The time complexity is O(√n + d(n) · k · log n), d(n) is the number of divisors of n and the extra space is O(k + d(n)).

Common mistake: Dividing the number of colourings by n. Wheels with a repeating pattern have fewer turns, so the result is wrong.

**To count up to turning, average what every turn keeps.**
