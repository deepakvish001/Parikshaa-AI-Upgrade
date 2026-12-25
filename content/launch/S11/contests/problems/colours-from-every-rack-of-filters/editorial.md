## Problem

**Add up, over all racks, the number of different XOR values the rack can give.**

```text
Input     Output
4         23
3 5 0 0
```

Codes 3 and 5 are independent, so the racks holding both give 4 colours; zeros add nothing.

## Understand The Problem

- A rack of rank `k` gives exactly `2^k` colours.
- The empty stack gives 0, so a rack of zeros has variety 1.
- Racks are counted by position, not by content.

> **Note:** The varieties are not additive, but the rank of all racks with the same right end changes at few places.

## Coming Up With The Solution

### Example 1: a code that is made by two others

Take 4, 1, 5. At `r = 3` the basis keeps the newest vectors: 5 from filter 3 and 1 from filter 2; filter 1 is no longer needed. So racks starting at 1 or 2 have rank 2 and the rack starting at 3 has rank 1.

**Why this example?** It shows an old filter being replaced by newer ones that give the same colours.

### Brute force

Build a basis from every left end. With 70000 filters that is about 2.4 billion insertions.

### Optimal

Sweep `r`. Each pivot stores a vector and the position it came from; a newer vector takes the place and the older one is reduced further. Rack `[l, r]` has rank equal to the pivots with position at least `l`. Sort at most 30 positions and add `length × 2^rank` per gap.

## Writing The Solution

Read the input, call `totalColours`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:colours-from-every-rack-of-fil-run]]

The time complexity is O(n · 30 · log 30) and the extra space is O(30).

Common mistake: keeping the first vector found for a pivot, which is fine for prefixes and wrong for racks that start later.

**A basis that prefers new elements answers every left end at once.**
