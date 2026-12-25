## Problem

**Find the first night up to T when at least k - 1 watched cards sit in their wanted slots.**

```text
Input       Output
5 3 10      2
2 3 1 5 4
1 3
4 1
2 1
```

Card 2 can never arrive, so it is the one left out. The other two ask for t with remainder 2 when divided by 3, and night 2 is the first.

## Understand The Problem

- A card stays inside its cycle of the permutation.
- A wanted slot in another cycle is never reached.
- The combined period can be far larger than 64 bits.

> **Note:** Cards in one cycle may disagree: then they can never be in place together.

## Coming Up With The Solution

### Example 1: cycles of length 3 and 4

One card needs t = 2 plus a multiple of 3, another t = 1 plus a multiple of 4. Together: 5, then every 12 nights. A third card needing an even t clashes with night 5, so leaving out the second card gives night 2.

**Why this example?** The card to drop is not always the first one that clashes.

### Brute force

Shuffle night by night. T is up to 10^18.

### Optimal

A card at position s of a cycle of length L reaches position w on nights t with remainder w - s mod L. Merge two such conditions with the extended Euclid method; they are compatible only if the remainders agree mod the gcd. Keep a merged result as (first night, period). Once the period passes T, only that one night can matter, so later cards are just checked against it, and nothing overflows. Merge all prefixes and all suffixes; for every card joined prefix and suffix around it, and take the smallest night.

## Writing The Solution

Read the input, call `firstNight`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:app-cards-shuffle-all-but-one-run]]

The time complexity is O(n + k log T) and the extra space is O(n + k).

Common mistake: multiplying periods in 64 bits, or answering -1 as soon as the period passes T.

**Cap the period at the limit, and skip one item with prefix and suffix.**
