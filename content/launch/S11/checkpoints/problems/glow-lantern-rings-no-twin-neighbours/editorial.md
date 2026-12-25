## Problem

**Count rings with no equal neighbours, where turned and flipped rings are the same.**

```text
Input   Output
2       6
4 3     1
12 2
```

For 4 lanterns and 3 colours, two colours used alternately give 3 designs, and using all three gives 3 more.

## Understand The Problem

- Neighbours around the whole circle differ, the last and first too.
- Not every colour must appear.
- Turning and flipping both make rings equal.

> **Note:** Burnside's lemma: the number of designs is the average, over all 2n symmetries, of the colourings each one keeps.

## Coming Up With The Solution

### Example 1: a ring of six

With n = 6 and k = 2 only the two alternating colourings are good. The turns by an even number keep both, the turns by an odd number keep none, so the turns give 6. The three flips through two opposite lanterns keep both, giving 6 more. The total 12 divided by 12 is 1.

**Why this example?** It shows both kinds of symmetry and which flips count.

### Brute force

Generate every colouring and normalise it under all symmetries. The number of colourings is near k to the power n.

### Optimal

A turn by i steps repeats a block of g = gcd(i, n) lanterns, so it keeps the good colourings of a ring of g, which number (k-1)^g plus or minus (k-1). Exactly phi(n/g) turns have that g. A flip whose axis cuts between two neighbours makes them equal, so it keeps none. For even n, the n/2 flips through two lanterns keep the good colourings of a path of n/2+1 lanterns, k(k-1)^(n/2). Add and multiply by the inverse of 2n.

## Writing The Solution

Read the input, call `lanternRings`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:glow-lantern-rings-no-twin-nei-run]]

The time complexity is O(t · (sqrt n + d(n) · (log n + d(n)))) and the extra space is O(d(n)).

Common mistake: Using the flip formula of ordinary necklaces, where neighbours may be equal.

**In Burnside, recount the fixed colourings whenever the rule on colourings changes.**
