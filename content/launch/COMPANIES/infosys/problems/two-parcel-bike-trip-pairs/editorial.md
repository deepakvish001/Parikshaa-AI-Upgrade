## Problem

**Count the pairs of parcels whose total is at most `cap` and whose difference is at least `gap`.**

```text
Input       Output
5 10 2      5
7 2 5 3 8
```

The sorted weights are 2, 3, 5, 7, 8. Parcel 2 can take 5, 7 or 8. Parcel 3 can take 5 or 7. Heavier ones have no partner, so the answer is 5.

## Understand The Problem

- The input order means nothing, so sorting is free.
- A pair is counted once: fix the lighter parcel and look only to its right.
- The answer can be near 5 billion, more than a 32-bit integer holds.

> **Note:** With `gap = 0` the block must still start after the parcel itself.

## Coming Up With The Solution

### Example 1: a tight cap

Take weights 1, 4, 6, 9 with cap 10 and gap 3. Weight 1 needs a partner of at least 4 and at most 9, so 4, 6 and 9 all work: 3 pairs. Weight 4 needs at least 7 and at most 6, so nothing works. The same holds for 6. The answer is 3.

**Why this example?** It shows a block that becomes empty, which must add zero and not a negative number.

### Brute force

Test every pair. For 100000 parcels this is about 5 billion tests, far beyond the time limit.

### Optimal

Sort the weights. For the parcel at place `i` the partner must be at least `a[i] + gap` and at most `cap − a[i]`. The first limit grows with `i` and the second shrinks, so one pointer moves only right and the other only left. Add the size of the block, and never less than zero.

## Writing The Solution

Read the input, call `loadPairs`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:two-parcel-bike-trip-pairs-run]]

The time complexity is O(n log n) and the extra space is O(n).

Common mistake: taking the sum rule count and subtracting the close pairs, because some close pairs were never in the first count.

**When both limits move one way in a sorted list, two pointers count the pairs.**
