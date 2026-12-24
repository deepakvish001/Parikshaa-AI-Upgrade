## Problem

**Put lamps on a ring of stalls, at least 2 empty stalls apart, for the largest total joy.**

```text
Input           Output
7               15
6 2 3 8 1 2 7
```

Stalls 3 and 6 have 2 empty stalls between them on one side and 3 on the other, so both can be lit for 15. Stalls 0 and 6 touch across the joint.

## Understand The Problem

- `joy[i]` is the value of stall `i`.
- The distance is checked in both directions around the ring.
- One lamp is always fine.

> **Note:** With fewer than 6 stalls, only one lamp fits.

## Coming Up With The Solution

### Example 1: a line first, then the ring

On a straight line 5, 1, 1, 6 the best values are 5, 5, 5 and max(5, 6 + 5) = 11. On a ring of these 4 stalls, stalls 0 and 3 are neighbours, so only 6 is possible.

**Why this example?** The same numbers give different answers on a line and on a ring. The joint is where the care is needed.

### Brute force

Try every set of stalls and check all pairs around the ring. With 100000 stalls there are 2^100000 sets.

### Optimal

On a straight line, stall `i` is either skipped, giving the best up to `i - 1`, or lit, giving `joy[i]` plus the best up to `i - 3`. For a ring, look at stalls 0 and 1; they are neighbours, so at most one is lit. Case one: neither is lit, so stalls 2 to n-1 form a line, and no pair of them breaks the rule across the joint. Case two: stall 0 is lit, which blocks 1, 2, n-2 and n-1, leaving 3 to n-3. Case three: stall 1 is lit, leaving 4 to n-2. Take the best of the three.

## Writing The Solution

Read the input, call `mostJoy`, and print what it returns.

[[code-tabs]]

## Testing / Reflection

[[visual:mela-ring-lamps-two-gap-run]]

The time complexity is O(n) and the extra space is O(1).

Common mistake: solving it as a straight line, or testing only the case of stall 0.

**To open a ring, decide about a few stalls at the joint, and the rest is a line.**
