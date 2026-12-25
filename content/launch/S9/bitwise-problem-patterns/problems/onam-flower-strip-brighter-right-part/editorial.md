## Problem

**Count the pairs of touching pieces where the XOR of the right one is greater than the XOR of the left one.**

```text
Input   Output
3       2
1 2 3
```

In sample 1 only `1 | 2` and `2 | 3` have a greater right piece; the other two choices are equal.

## Understand The Problem

- The two pieces touch, so they share the cut point.
- They may stop anywhere in the strip.
- There are about `n³/6` choices.

> **Note:** The count needs 64 bits.

## Coming Up With The Solution

### Example 1: three prefixes

Take prefixes 2, 7 and 4 as outer start, cut and outer end. The left shade is 2 ^ 7 = 5 and the right is 7 ^ 4 = 3. The ends 2 and 4 differ first at bit 2. The cut 7 has bit 2 set, unlike the start 2, so the left shade is greater.

**Why this example?** The third prefix only matters through one bit.

### Brute force

Try all triples. With 50000 tiles there are about 2·10^13.

### Optimal

With prefixes `P`, the choice is three points `l < m ≤ r`: left is `P[l] ^ P[m]`, right is `P[m] ^ P[r]`. Their XOR is `P[l] ^ P[r]`, so they first differ at its top bit `h`. The right one is greater when its bit `h` is 1, that is when `P[m]` and `P[l]` agree at bit `h`. Such `l` and `r` agree above `h` and differ at `h`. So for each `h`, take the groups of equal upper bits, in index order. When scanning `r`, each earlier `l` of the other side adds the number of prefixes of its own bit value between `l` and `r`. With a running count array this is `count × upto[r] - summed`. Then split each group by bit `h` for the next round.

## Writing The Solution

Read the input, call `countCuts`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:onam-flower-strip-brighter-rig-run]]

The time complexity is O(30·n) and the extra space is O(30·n).

Common mistake: counting the cut only among the prefixes of the same group.

**Compare two XORs at the highest bit where they differ.**
